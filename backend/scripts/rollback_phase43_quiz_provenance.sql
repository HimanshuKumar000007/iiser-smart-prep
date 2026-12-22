-- Phase 4.3 Rollback Script for Additive Provenance & Active-Timing Columns (Draft)

DROP INDEX IF EXISTS public.idx_quiz_reconciliation_audit_user;
DROP INDEX IF EXISTS public.idx_quiz_reconciliation_audit_batch;
DROP TABLE IF EXISTS public.quiz_reconciliation_audit_log;

ALTER TABLE public.question_attempts
  DROP COLUMN IF EXISTS reconciled_at,
  DROP COLUMN IF EXISTS grading_status,
  DROP COLUMN IF EXISTS selected_option_text,
  DROP COLUMN IF EXISTS question_content_hash,
  DROP COLUMN IF EXISTS answer_key_version;

ALTER TABLE public.chapter_quiz_attempts
  DROP COLUMN IF EXISTS reconciliation_batch_id,
  DROP COLUMN IF EXISTS reconciled_at,
  DROP COLUMN IF EXISTS timing_reliability,
  DROP COLUMN IF EXISTS excluded_background_seconds,
  DROP COLUMN IF EXISTS elapsed_wall_clock_seconds,
  DROP COLUMN IF EXISTS active_time_seconds,
  DROP COLUMN IF EXISTS timing_mode,
  DROP COLUMN IF EXISTS catalog_version,
  DROP COLUMN IF EXISTS scoring_policy_version;
