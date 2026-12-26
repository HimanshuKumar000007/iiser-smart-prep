-- Phase 9.1: Personalised Recovery Intelligence & Concept Recovery Lifecycle Migration
-- Additive, idempotent, per-user isolated via backend JWT service access, reversible.

CREATE TABLE IF NOT EXISTS public.student_concept_recovery_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  chapter_id TEXT NOT NULL,
  topic_id TEXT NOT NULL,
  subject TEXT,
  event_type TEXT NOT NULL,
  evidence_type TEXT NOT NULL,
  source_assessment_id TEXT,
  source_question_id TEXT,
  is_correct BOOLEAN,
  idempotency_key TEXT UNIQUE,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_recovery_events_user_concept
  ON public.student_concept_recovery_events (user_id, chapter_id, topic_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_recovery_events_user_recent
  ON public.student_concept_recovery_events (user_id, created_at DESC);
