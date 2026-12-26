-- Phase 8 Rollback Script for Additive Mock Integrity Columns & Audit Log

DROP INDEX IF EXISTS public.idx_mock_reconciliation_audit_result;
DROP INDEX IF EXISTS public.idx_mock_reconciliation_audit_user;
DROP INDEX IF EXISTS public.idx_mock_reconciliation_audit_batch;
DROP TABLE IF EXISTS public.mock_reconciliation_audit_log;

ALTER TABLE public.mock_question_attempts
  DROP COLUMN IF EXISTS reconciliation_batch_id,
  DROP COLUMN IF EXISTS reconciled_at,
  DROP COLUMN IF EXISTS original_is_correct,
  DROP COLUMN IF EXISTS original_correct_answer,
  DROP COLUMN IF EXISTS answer_key_version,
  DROP COLUMN IF EXISTS question_version,
  DROP COLUMN IF EXISTS response_state;

ALTER TABLE public.mock_results
  DROP COLUMN IF EXISTS reconciliation_batch_id,
  DROP COLUMN IF EXISTS reconciled_at,
  DROP COLUMN IF EXISTS paper_version,
  DROP COLUMN IF EXISTS marks,
  DROP COLUMN IF EXISTS assessment_type;
