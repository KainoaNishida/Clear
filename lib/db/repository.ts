import { desc, eq } from "drizzle-orm";
import {
  articleCompanionDrafts,
  contextSources,
  publishedStories,
  rawArticles,
  storyCandidates,
  type StoryCandidateStatus
} from "@/lib/db/schema";
import { getDb } from "@/lib/db/client";
import {
  ARTICLE_COMPANION_SCHEMA_VERSION,
  type ArticleCompanionDocument,
  validateArticleCompanionDocument
} from "@/lib/article-document";
import { featuredStory } from "@/lib/story";
import { contentHashForText, canonicalizeUrl } from "@/lib/ingestion/url";
import { assertCandidateStatusTransition } from "@/lib/review/status";

export type ReviewQueueItem = {
  id: string;
  slug: string;
  title: string;
  status: StoryCandidateStatus;
  topicTags: string[];
  priorityReason: string;
  updatedAt: string;
};

export type CandidateDetail = ReviewQueueItem & {
  document: ArticleCompanionDocument;
  sources: ArticleCompanionDocument["sources"];
  reviewNotes: string | null;
};

export async function listPublishedStories(): Promise<
  ArticleCompanionDocument[]
> {
  const db = getDb();

  if (!db) {
    return [featuredStory];
  }

  const rows = await db
    .select({ document: publishedStories.document })
    .from(publishedStories)
    .orderBy(desc(publishedStories.publishedAt));

  return rows.map((row) => validateArticleCompanionDocument(row.document));
}

export async function getPublishedStoryBySlug(
  slug: string
): Promise<ArticleCompanionDocument | null> {
  const db = getDb();

  if (!db) {
    return slug === featuredStory.metadata.slug ? featuredStory : null;
  }

  const [row] = await db
    .select({ document: publishedStories.document })
    .from(publishedStories)
    .where(eq(publishedStories.slug, slug))
    .limit(1);

  return row ? validateArticleCompanionDocument(row.document) : null;
}

export async function listReviewQueue(): Promise<ReviewQueueItem[]> {
  const db = getDb();

  if (!db) {
    return [seedReviewQueueItem()];
  }

  const rows = await db
    .select()
    .from(storyCandidates)
    .orderBy(desc(storyCandidates.updatedAt))
    .limit(50);

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    status: row.status,
    topicTags: row.topicTags,
    priorityReason: row.priorityReason,
    updatedAt: row.updatedAt.toISOString()
  }));
}

export async function getCandidateDetail(
  candidateId: string
): Promise<CandidateDetail | null> {
  const db = getDb();

  if (!db) {
    return candidateId === "seed-callais" ? seedCandidateDetail() : null;
  }

  const [candidate] = await db
    .select()
    .from(storyCandidates)
    .where(eq(storyCandidates.id, candidateId))
    .limit(1);

  if (!candidate) {
    return null;
  }

  const [draft] = await db
    .select()
    .from(articleCompanionDrafts)
    .where(eq(articleCompanionDrafts.candidateId, candidateId))
    .orderBy(desc(articleCompanionDrafts.updatedAt))
    .limit(1);

  const sources = await db
    .select()
    .from(contextSources)
    .where(eq(contextSources.candidateId, candidateId));

  const document = draft
    ? validateArticleCompanionDocument(draft.document)
    : featuredStory;

  return {
    id: candidate.id,
    slug: candidate.slug,
    title: candidate.title,
    status: candidate.status,
    topicTags: candidate.topicTags,
    priorityReason: candidate.priorityReason,
    updatedAt: candidate.updatedAt.toISOString(),
    document,
    sources: sources.map((source) => ({
      id: source.id,
      title: source.title,
      publisher: source.publisher,
      url: source.url,
      note: source.note,
      type: source.type
    })),
    reviewNotes: draft?.reviewNotes ?? null
  };
}

export async function createManualRawArticle(input: {
  url: string;
  title?: string;
  publisher?: string;
}) {
  const canonicalUrl = canonicalizeUrl(input.url);
  const title = input.title?.trim() || canonicalUrl.hostname;
  const contentHash = contentHashForText(`${canonicalUrl.href}:${title}`);
  const db = getDb();

  if (!db) {
    return {
      id: "local-manual-intake",
      canonicalUrl: canonicalUrl.href,
      title,
      fetchStatus: "pending" as const
    };
  }

  const [row] = await db
    .insert(rawArticles)
    .values({
      url: input.url,
      canonicalUrl: canonicalUrl.href,
      title,
      publisher: input.publisher,
      contentHash,
      fetchStatus: "pending"
    })
    .onConflictDoUpdate({
      target: rawArticles.canonicalUrl,
      set: {
        title,
        publisher: input.publisher,
        fetchStatus: "pending"
      }
    })
    .returning({
      id: rawArticles.id,
      canonicalUrl: rawArticles.canonicalUrl,
      title: rawArticles.title,
      fetchStatus: rawArticles.fetchStatus
    });

  return row;
}

export async function storeDraftCandidate(input: {
  slug: string;
  title: string;
  topicTags: string[];
  priorityReason: string;
  document: ArticleCompanionDocument;
  modelName: string;
  modelMetadata: Record<string, unknown>;
}) {
  const db = getDb();

  if (!db) {
    return {
      candidateId: "local-candidate",
      draftId: "local-draft",
      status: "needs_review" as const
    };
  }

  const [candidate] = await db
    .insert(storyCandidates)
    .values({
      slug: input.slug,
      title: input.title,
      topicTags: input.topicTags,
      priorityReason: input.priorityReason,
      status: "needs_review"
    })
    .returning();

  const [draft] = await db
    .insert(articleCompanionDrafts)
    .values({
      candidateId: candidate.id,
      document: input.document,
      schemaVersion: ARTICLE_COMPANION_SCHEMA_VERSION,
      modelName: input.modelName,
      modelMetadata: input.modelMetadata,
      status: "needs_review"
    })
    .returning();

  return {
    candidateId: candidate.id,
    draftId: draft.id,
    status: candidate.status
  };
}

export async function reviewCandidateDecision(input: {
  candidateId: string;
  decision: "approved" | "rejected" | "needs_review";
  reviewNotes?: string;
}) {
  const db = getDb();

  if (!db) {
    return {
      candidateId: input.candidateId,
      status: input.decision
    };
  }

  const [candidate] = await db
    .select()
    .from(storyCandidates)
    .where(eq(storyCandidates.id, input.candidateId))
    .limit(1);

  if (!candidate) {
    throw new Error("Candidate not found.");
  }

  assertCandidateStatusTransition(candidate.status, input.decision);

  const [updated] = await db
    .update(storyCandidates)
    .set({ status: input.decision, updatedAt: new Date() })
    .where(eq(storyCandidates.id, input.candidateId))
    .returning();

  await db
    .update(articleCompanionDrafts)
    .set({
      status:
        input.decision === "approved"
          ? "approved"
          : input.decision === "rejected"
            ? "rejected"
            : "needs_review",
      reviewNotes: input.reviewNotes,
      updatedAt: new Date()
    })
    .where(eq(articleCompanionDrafts.candidateId, input.candidateId));

  return {
    candidateId: updated.id,
    status: updated.status
  };
}

function seedReviewQueueItem(): ReviewQueueItem {
  return {
    id: "seed-callais",
    slug: featuredStory.metadata.slug,
    title: featuredStory.metadata.title,
    status: "needs_review",
    topicTags: featuredStory.metadata.tags,
    priorityReason:
      "Seeded Article Companion used as the review queue example until DATABASE_URL is configured.",
    updatedAt: featuredStory.metadata.lastReviewedAt
  };
}

function seedCandidateDetail(): CandidateDetail {
  return {
    ...seedReviewQueueItem(),
    document: featuredStory,
    sources: featuredStory.sources,
    reviewNotes:
      "Seed fallback. Connect DATABASE_URL to review real ingested candidates."
  };
}

