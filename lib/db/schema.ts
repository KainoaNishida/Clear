import {
  boolean,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from "drizzle-orm/pg-core";
import type { ArticleCompanionDocument } from "@/lib/article-document";

export const feedTypeEnum = pgEnum("feed_type", [
  "rss",
  "publisher_page",
  "court_government",
  "manual"
]);

export const fetchStatusEnum = pgEnum("fetch_status", [
  "pending",
  "fetched",
  "failed",
  "duplicate"
]);

export const storyCandidateStatusEnum = pgEnum("story_candidate_status", [
  "ingested",
  "candidate",
  "drafted",
  "needs_review",
  "approved",
  "published",
  "rejected"
]);

export const contextSourceTypeEnum = pgEnum("context_source_type", [
  "primary",
  "article",
  "background",
  "reference"
]);

export const draftStatusEnum = pgEnum("draft_status", [
  "drafted",
  "needs_review",
  "approved",
  "published",
  "rejected"
]);

export const sourceFeeds = pgTable("source_feeds", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  publisher: text("publisher").notNull(),
  url: text("url").notNull(),
  type: feedTypeEnum("type").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
});

export const rawArticles = pgTable(
  "raw_articles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sourceFeedId: uuid("source_feed_id").references(() => sourceFeeds.id),
    url: text("url").notNull(),
    canonicalUrl: text("canonical_url").notNull(),
    title: text("title").notNull(),
    publisher: text("publisher"),
    byline: text("byline"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    fetchedAt: timestamp("fetched_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    excerpt: text("excerpt"),
    bodyText: text("body_text"),
    contentHash: text("content_hash").notNull(),
    fetchStatus: fetchStatusEnum("fetch_status").notNull().default("pending"),
    error: text("error")
  },
  (table) => ({
    canonicalUrlIdx: uniqueIndex("raw_articles_canonical_url_idx").on(
      table.canonicalUrl
    ),
    contentHashIdx: uniqueIndex("raw_articles_content_hash_idx").on(
      table.contentHash
    )
  })
);

export const storyCandidates = pgTable("story_candidates", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull(),
  title: text("title").notNull(),
  topicTags: jsonb("topic_tags").$type<string[]>().notNull().default([]),
  priorityReason: text("priority_reason").notNull(),
  status: storyCandidateStatusEnum("status").notNull().default("candidate"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
});

export const contextSources = pgTable("context_sources", {
  id: uuid("id").defaultRandom().primaryKey(),
  candidateId: uuid("candidate_id")
    .notNull()
    .references(() => storyCandidates.id),
  type: contextSourceTypeEnum("type").notNull(),
  title: text("title").notNull(),
  publisher: text("publisher").notNull(),
  url: text("url").notNull(),
  note: text("note").notNull(),
  capturedText: text("captured_text"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow()
});

export const articleCompanionDrafts = pgTable("article_companion_drafts", {
  id: uuid("id").defaultRandom().primaryKey(),
  candidateId: uuid("candidate_id")
    .notNull()
    .references(() => storyCandidates.id),
  document: jsonb("document").$type<ArticleCompanionDocument>().notNull(),
  schemaVersion: text("schema_version").notNull(),
  modelName: text("model_name"),
  modelMetadata: jsonb("model_metadata").$type<Record<string, unknown>>(),
  reviewNotes: text("review_notes"),
  status: draftStatusEnum("status").notNull().default("drafted"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
});

export const publishedStories = pgTable(
  "published_stories",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull(),
    draftId: uuid("draft_id").references(() => articleCompanionDrafts.id),
    document: jsonb("document").$type<ArticleCompanionDocument>().notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    slugIdx: uniqueIndex("published_stories_slug_idx").on(table.slug)
  })
);

export type StoryCandidateStatus =
  (typeof storyCandidateStatusEnum.enumValues)[number];

export type DraftStatus = (typeof draftStatusEnum.enumValues)[number];
