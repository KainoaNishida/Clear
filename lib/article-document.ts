import { z } from "zod";

export const ARTICLE_COMPANION_SCHEMA_VERSION = "article-companion.v1";

export type StorySection = {
  id: string;
  label: string;
};

export const storySections: StorySection[] = [
  { id: "context", label: "Before the article" },
  { id: "decision", label: "Decision brief" },
  { id: "article", label: "The story" },
  { id: "definitions", label: "Companion notes" },
  { id: "timeline", label: "Timeline" },
  { id: "perspectives", label: "Disagreement" },
  { id: "sources", label: "Source ledger" },
  { id: "synthesis", label: "Carry forward" }
];

const ContextBriefItemSchema = z.object({
  label: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1)
});

const BriefPointSchema = z.object({
  label: z.string().min(1),
  body: z.string().min(1)
});

const HelperNoteSchema = z.object({
  label: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1)
});

const ArticleSectionSchema = z.object({
  id: z.string().min(1),
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  paragraphs: z.array(z.string().min(1)).min(1),
  helperNote: HelperNoteSchema.optional()
});

const DefinitionSchema = z.object({
  term: z.string().min(1),
  description: z.string().min(1)
});

const ActorSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1)
});

const TimelineItemSchema = z.object({
  date: z.string().min(1),
  event: z.string().min(1)
});

const PerspectiveSchema = z.object({
  label: z.string().min(1),
  claim: z.string().min(1),
  reasoning: z.string().min(1)
});

const SourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.string().url(),
  note: z.string().min(1),
  type: z.enum(["primary", "article", "background", "reference"])
});

export const ArticleCompanionDocumentSchema = z
  .object({
    schemaVersion: z.literal(ARTICLE_COMPANION_SCHEMA_VERSION),
    metadata: z.object({
      slug: z.string().min(1),
      title: z.string().min(1),
      status: z.string().min(1),
      lastReviewedAt: z.string().min(1),
      publishedAt: z.string().nullable(),
      tags: z.array(z.string().min(1)).min(1),
      primaryArticleIds: z.array(z.string().min(1))
    }),
    readerFrame: z.object({
      summary: z.string().min(1),
      whyItMatters: z.string().min(1),
      contextBrief: z.array(ContextBriefItemSchema).min(1)
    }),
    coreBrief: z.object({
      kicker: z.string().min(1),
      title: z.string().min(1),
      summary: z.string().min(1),
      points: z.array(BriefPointSchema).min(1)
    }),
    articleSections: z.array(ArticleSectionSchema).min(1),
    companionNotes: z.object({
      definitions: z.array(DefinitionSchema),
      actors: z.array(ActorSchema),
      timeline: z.array(TimelineItemSchema),
      perspectives: z.array(PerspectiveSchema)
    }),
    sources: z.array(SourceSchema).min(1),
    synthesis: z.object({
      title: z.string().min(1),
      body: z.string().min(1)
    }),
    evidenceMap: z.record(z.string(), z.array(z.string().min(1)).min(1))
  })
  .superRefine((document, context) => {
    const sourceIds = new Set(document.sources.map((source) => source.id));

    for (const [sectionId, evidenceSourceIds] of Object.entries(
      document.evidenceMap
    )) {
      for (const sourceId of evidenceSourceIds) {
        if (!sourceIds.has(sourceId)) {
          context.addIssue({
            code: "custom",
            message: `Evidence map for "${sectionId}" references missing source "${sourceId}".`,
            path: ["evidenceMap", sectionId]
          });
        }
      }
    }

    const requiredSections = [
      "context",
      "decision",
      ...document.articleSections.map((section) => section.id),
      "sources",
      "synthesis"
    ];

    for (const sectionId of requiredSections) {
      if (!document.evidenceMap[sectionId]) {
        context.addIssue({
          code: "custom",
          message: `Evidence map is missing "${sectionId}".`,
          path: ["evidenceMap", sectionId]
        });
      }
    }
  });

export type ArticleCompanionDocument = z.infer<
  typeof ArticleCompanionDocumentSchema
>;

export type ArticleCompanionSource = ArticleCompanionDocument["sources"][number];

export function validateArticleCompanionDocument(
  document: unknown
): ArticleCompanionDocument {
  return ArticleCompanionDocumentSchema.parse(document);
}

