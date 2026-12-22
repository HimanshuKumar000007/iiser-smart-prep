-- Phase 4.3 Additive Provenance & Active-Timing Migration (Draft — DO NOT apply without approval)
-- Preserves all existing columns and records cleanly; every added column is nullable with safe defaults.

ALTER TABLE public.chapter_quiz_attempts
  ADD COLUMN IF NOT EXISTS scoring_policy_version TEXT,
  ADD COLUMN IF NOT EXISTS catalog_version TEXT,
  ADD COLUMN IF NOT EXISTS timing_mode TEXT DEFAULT 'wall_clock',
  ADD COLUMN IF NOT EXISTS active_time_seconds INT,
  ADD COLUMN IF NOT EXISTS elapsed_wall_clock_seconds INT,
  ADD COLUMN IF NOT EXISTS excluded_background_seconds INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS timing_reliability TEXT DEFAULT 'LEGACY_WALL_CLOCK',
  ADD COLUMN IF NOT EXISTS reconciled_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS reconciliation_batch_id TEXT;

ALTER TABLE public.question_attempts
  ADD COLUMN IF NOT EXISTS answer_key_version TEXT,
  ADD COLUMN IF NOT EXISTS question_content_hash TEXT,
  ADD COLUMN IF NOT EXISTS selected_option_text TEXT,
  ADD COLUMN IF NOT EXISTS grading_status TEXT DEFAULT 'GRADED_LIVE',
  ADD COLUMN IF NOT EXISTS reconciled_at TIMESTAMPTZ;

CREATE TABLE IF NOT EXISTS public.quiz_reconciliation_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id TEXT NOT NULL,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  quiz_attempt_id UUID REFERENCES public.chapter_quiz_attempts(id) ON DELETE CASCADE,
  question_id TEXT,
  classification TEXT NOT NULL,
  old_values JSONB NOT NULL DEFAULT '{}'::jsonb,
  new_values JSONB NOT NULL DEFAULT '{}'::jsonb,
  applied BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_quiz_reconciliation_audit_batch ON public.quiz_reconciliation_audit_log(batch_id);
CREATE INDEX IF NOT EXISTS idx_quiz_reconciliation_audit_user ON public.quiz_reconciliation_audit_log(user_id);
