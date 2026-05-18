CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE "feed_type" AS ENUM (
  'rss',
  'publisher_page',
  'court_government',
  'manual'
);

CREATE TYPE "fetch_status" AS ENUM (
  'pending',
  'fetched',
  'failed',
  'duplicate'
);

CREATE TYPE "story_candidate_status" AS ENUM (
  'ingested',
  'candidate',
  'drafted',
  'needs_review',
  'approved',
  'published',
  'rejected'
);

CREATE TYPE "context_source_type" AS ENUM (
  'primary',
  'article',
  'background',
  'reference'
);

CREATE TYPE "draft_status" AS ENUM (
  'drafted',
  'needs_review',
  'approved',
  'published',
  'rejected'
);

CREATE TABLE "source_feeds" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "publisher" text NOT NULL,
  "url" text NOT NULL,
  "type" "feed_type" NOT NULL,
  "active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "raw_articles" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "source_feed_id" uuid REFERENCES "source_feeds"("id"),
  "url" text NOT NULL,
  "canonical_url" text NOT NULL,
  "title" text NOT NULL,
  "publisher" text,
  "byline" text,
  "published_at" timestamp with time zone,
  "fetched_at" timestamp with time zone DEFAULT now() NOT NULL,
  "excerpt" text,
  "body_text" text,
  "content_hash" text NOT NULL,
  "fetch_status" "fetch_status" DEFAULT 'pending' NOT NULL,
  "error" text
);

CREATE UNIQUE INDEX "raw_articles_canonical_url_idx"
  ON "raw_articles" ("canonical_url");

CREATE UNIQUE INDEX "raw_articles_content_hash_idx"
  ON "raw_articles" ("content_hash");

CREATE TABLE "story_candidates" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "title" text NOT NULL,
  "topic_tags" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "priority_reason" text NOT NULL,
  "status" "story_candidate_status" DEFAULT 'candidate' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "context_sources" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "candidate_id" uuid NOT NULL REFERENCES "story_candidates"("id"),
  "type" "context_source_type" NOT NULL,
  "title" text NOT NULL,
  "publisher" text NOT NULL,
  "url" text NOT NULL,
  "note" text NOT NULL,
  "captured_text" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "article_companion_drafts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "candidate_id" uuid NOT NULL REFERENCES "story_candidates"("id"),
  "document" jsonb NOT NULL,
  "schema_version" text NOT NULL,
  "model_name" text,
  "model_metadata" jsonb,
  "review_notes" text,
  "status" "draft_status" DEFAULT 'drafted' NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "published_stories" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "slug" text NOT NULL,
  "draft_id" uuid REFERENCES "article_companion_drafts"("id"),
  "document" jsonb NOT NULL,
  "published_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE UNIQUE INDEX "published_stories_slug_idx"
  ON "published_stories" ("slug");

