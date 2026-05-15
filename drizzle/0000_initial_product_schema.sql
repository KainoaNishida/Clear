CREATE TYPE story_version_status AS ENUM ('draft', 'published', 'archived');
CREATE TYPE draft_status AS ENUM ('intake', 'generated', 'needs_review', 'approved', 'published', 'rejected');
CREATE TYPE pipeline_job_status AS ENUM ('queued', 'running', 'blocked', 'completed', 'failed');
CREATE TYPE pipeline_job_type AS ENUM ('source_normalization', 'claim_extraction', 'concept_mapping', 'story_drafting', 'story_validation', 'publication');
CREATE TYPE editor_role AS ENUM ('editor', 'admin');

CREATE TABLE raw_source_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id text NOT NULL,
  url text,
  title text NOT NULL,
  publisher text NOT NULL,
  author text,
  source_type text NOT NULL,
  fetched_at timestamptz NOT NULL,
  published_at timestamptz,
  raw_text text,
  excerpt text,
  storage_status text NOT NULL,
  editor_notes text,
  content_hash text,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX raw_source_documents_url_idx ON raw_source_documents (url);
CREATE UNIQUE INDEX raw_source_documents_content_hash_idx ON raw_source_documents (content_hash);

CREATE TABLE normalized_source_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  raw_source_document_id uuid NOT NULL REFERENCES raw_source_documents(id),
  external_id text NOT NULL,
  title text NOT NULL,
  publisher text NOT NULL,
  source_type text NOT NULL,
  content_hash text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX normalized_source_documents_raw_source_idx ON normalized_source_documents (raw_source_document_id);
CREATE INDEX normalized_source_documents_content_hash_idx ON normalized_source_documents (content_hash);

CREATE TABLE story_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id text NOT NULL,
  slug text NOT NULL,
  title text NOT NULL,
  status draft_status NOT NULL DEFAULT 'needs_review',
  payload jsonb NOT NULL,
  created_by_editor_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX story_drafts_slug_idx ON story_drafts (slug);
CREATE UNIQUE INDEX story_drafts_external_id_idx ON story_drafts (external_id);

CREATE TABLE story_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  story_id text NOT NULL,
  slug text NOT NULL,
  version integer NOT NULL,
  status story_version_status NOT NULL DEFAULT 'draft',
  story jsonb NOT NULL,
  source_document_ids text[] NOT NULL,
  published_at timestamptz,
  published_by_editor_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX story_versions_slug_status_idx ON story_versions (slug, status);
CREATE UNIQUE INDEX story_versions_story_version_idx ON story_versions (story_id, version);

CREATE TABLE concepts (
  id text PRIMARY KEY,
  name text NOT NULL,
  domain text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE validation_issues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id text NOT NULL,
  draft_id uuid REFERENCES story_drafts(id),
  story_version_id uuid REFERENCES story_versions(id),
  severity text NOT NULL,
  object_id text NOT NULL,
  rule_id text NOT NULL,
  message text NOT NULL,
  payload jsonb NOT NULL,
  resolved boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX validation_issues_draft_idx ON validation_issues (draft_id);
CREATE INDEX validation_issues_story_version_idx ON validation_issues (story_version_id);

CREATE TABLE pipeline_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id text NOT NULL,
  type pipeline_job_type NOT NULL,
  status pipeline_job_status NOT NULL DEFAULT 'queued',
  draft_id uuid REFERENCES story_drafts(id),
  payload jsonb NOT NULL,
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX pipeline_jobs_draft_idx ON pipeline_jobs (draft_id);
CREATE INDEX pipeline_jobs_status_idx ON pipeline_jobs (status);

CREATE TABLE editor_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  display_name text NOT NULL,
  role editor_role NOT NULL DEFAULT 'editor',
  password_hash text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX editor_users_email_idx ON editor_users (email);

CREATE TABLE interaction_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  external_id text NOT NULL,
  anonymous_user_id text,
  user_id text,
  story_id text NOT NULL,
  signal_type text NOT NULL,
  target_id text,
  value jsonb,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX interaction_events_story_idx ON interaction_events (story_id);
CREATE INDEX interaction_events_signal_idx ON interaction_events (signal_type);
