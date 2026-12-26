-- Phase 8: Additive Full Mock & Assessment Integrity Migration
-- Reversible, non-destructive, safe for existing student rows.

ALTER TABLE public.mock_results
  ADD COLUMN IF NOT EXISTS assessment_type TEXT,
  ADD COLUMN IF NOT EXISTS marks INT,
  ADD COLUMN IF NOT EXISTS paper_version TEXT,
  ADD COLUMN IF NOT EXISTS reconciled_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS reconciliation_batch_id TEXT;

ALTER TABLE public.mock_question_attempts
  ADD COLUMN IF NOT EXISTS response_state TEXT,
  ADD COLUMN IF NOT EXISTS question_version TEXT,
  ADD COLUMN IF NOT EXISTS answer_key_version TEXT,
  ADD COLUMN IF NOT EXISTS original_correct_answer INT,
  ADD COLUMN IF NOT EXISTS original_is_correct BOOLEAN,
  ADD COLUMN IF NOT EXISTS reconciled_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS reconciliation_batch_id TEXT;

CREATE TABLE IF NOT EXISTS public.mock_reconciliation_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_id TEXT NOT NULL,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  mock_result_id UUID REFERENCES public.mock_results(id) ON DELETE CASCADE,
  question_id TEXT,
  classification TEXT NOT NULL,
  old_values JSONB NOT NULL DEFAULT '{}'::jsonb,
  new_values JSONB NOT NULL DEFAULT '{}'::jsonb,
  applied BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_mock_reconciliation_audit_batch
  ON public.mock_reconciliation_audit_log(batch_id);
CREATE INDEX IF NOT EXISTS idx_mock_reconciliation_audit_user
  ON public.mock_reconciliation_audit_log(user_id);
CREATE INDEX IF NOT EXISTS idx_mock_reconciliation_audit_result
  ON public.mock_reconciliation_audit_log(mock_result_id);
