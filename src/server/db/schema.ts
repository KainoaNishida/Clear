import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid
} from "drizzle-orm/pg-core";

import type {
  InteractionEvent,
  NormalizedSourceDocument,
  PipelineJob,
  RawSourceDocument,
  Story,
  StoryDraft,
  ValidationIssue
} from "@/src/content-model";

export const storyVersionStatus = pgEnum("story_version_status", [
  "draft",
  "published",
  "archived"
]);

export const draftStatus = pgEnum("draft_status", [
  "intake",
  "generated",
  "needs_review",
  "approved",
  "published",
  "rejected"
]);

export const pipelineJobStatus = pgEnum("pipeline_job_status", [
  "queued",
  "running",
  "blocked",
  "completed",
  "failed"
]);

export const pipelineJobType = pgEnum("pipeline_job_type", [
  "source_normalization",
  "claim_extraction",
  "concept_mapping",
  "story_drafting",
  "story_validation",
  "publication"
]);

export const editorRole = pgEnum("editor_role", ["editor", "admin"]);

export const rawSourceDocuments = pgTable(
  "raw_source_documents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    externalId: text("external_id").notNull(),
    url: text("url"),
    title: text("title").notNull(),
    publisher: text("publisher").notNull(),
    author: text("author"),
    sourceType: text("source_type").notNull(),
    fetchedAt: timestamp("fetched_at", { withTimezone: true }).notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    rawText: text("raw_text"),
    excerpt: text("excerpt"),
    storageStatus: text("storage_status").notNull(),
    editorNotes: text("editor_notes"),
    contentHash: text("content_hash"),
    payload: jsonb("payload").$type<RawSourceDocument>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    urlIdx: index("raw_source_documents_url_idx").on(table.url),
    contentHashIdx: uniqueIndex("raw_source_documents_content_hash_idx").on(
      table.contentHash
    )
  })
);

export const normalizedSourceDocuments = pgTable(
  "normalized_source_documents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    rawSourceDocumentId: uuid("raw_source_document_id")
      .notNull()
      .references(() => rawSourceDocuments.id),
    externalId: text("external_id").notNull(),
    title: text("title").notNull(),
    publisher: text("publisher").notNull(),
    sourceType: text("source_type").notNull(),
    contentHash: text("content_hash").notNull(),
    payload: jsonb("payload").$type<NormalizedSourceDocument>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    rawSourceIdx: index("normalized_source_documents_raw_source_idx").on(
      table.rawSourceDocumentId
    ),
    contentHashIdx: index("normalized_source_documents_content_hash_idx").on(
      table.contentHash
    )
  })
);

export const storyDrafts = pgTable(
  "story_drafts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    externalId: text("external_id").notNull(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    status: draftStatus("status").notNull().default("needs_review"),
    payload: jsonb("payload").$type<StoryDraft>().notNull(),
    createdByEditorId: uuid("created_by_editor_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    slugIdx: index("story_drafts_slug_idx").on(table.slug),
    externalIdIdx: uniqueIndex("story_drafts_external_id_idx").on(table.externalId)
  })
);

export const storyVersions = pgTable(
  "story_versions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    storyId: text("story_id").notNull(),
    slug: text("slug").notNull(),
    version: integer("version").notNull(),
    status: storyVersionStatus("status").notNull().default("draft"),
    story: jsonb("story").$type<Story>().notNull(),
    sourceDocumentIds: text("source_document_ids").array().notNull(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    publishedByEditorId: uuid("published_by_editor_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    slugStatusIdx: index("story_versions_slug_status_idx").on(
      table.slug,
      table.status
    ),
    versionIdx: uniqueIndex("story_versions_story_version_idx").on(
      table.storyId,
      table.version
    )
  })
);

export const concepts = pgTable("concepts", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  domain: text("domain").notNull(),
  payload: jsonb("payload").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
});

export const validationIssues = pgTable(
  "validation_issues",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    externalId: text("external_id").notNull(),
    draftId: uuid("draft_id").references(() => storyDrafts.id),
    storyVersionId: uuid("story_version_id").references(() => storyVersions.id),
    severity: text("severity").notNull(),
    objectId: text("object_id").notNull(),
    ruleId: text("rule_id").notNull(),
    message: text("message").notNull(),
    payload: jsonb("payload").$type<ValidationIssue>().notNull(),
    resolved: boolean("resolved").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    draftIdx: index("validation_issues_draft_idx").on(table.draftId),
    storyVersionIdx: index("validation_issues_story_version_idx").on(
      table.storyVersionId
    )
  })
);

export const pipelineJobs = pgTable(
  "pipeline_jobs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    externalId: text("external_id").notNull(),
    type: pipelineJobType("type").notNull(),
    status: pipelineJobStatus("status").notNull().default("queued"),
    draftId: uuid("draft_id").references(() => storyDrafts.id),
    payload: jsonb("payload").$type<PipelineJob>().notNull(),
    errorMessage: text("error_message"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    draftIdx: index("pipeline_jobs_draft_idx").on(table.draftId),
    statusIdx: index("pipeline_jobs_status_idx").on(table.status)
  })
);

export const editorUsers = pgTable(
  "editor_users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: text("email").notNull(),
    displayName: text("display_name").notNull(),
    role: editorRole("role").notNull().default("editor"),
    passwordHash: text("password_hash"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    emailIdx: uniqueIndex("editor_users_email_idx").on(table.email)
  })
);

export const interactionEvents = pgTable(
  "interaction_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    externalId: text("external_id").notNull(),
    anonymousUserId: text("anonymous_user_id"),
    userId: text("user_id"),
    storyId: text("story_id").notNull(),
    signalType: text("signal_type").notNull(),
    targetId: text("target_id"),
    value: jsonb("value"),
    payload: jsonb("payload").$type<InteractionEvent>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow()
  },
  (table) => ({
    storyIdx: index("interaction_events_story_idx").on(table.storyId),
    signalIdx: index("interaction_events_signal_idx").on(table.signalType)
  })
);
