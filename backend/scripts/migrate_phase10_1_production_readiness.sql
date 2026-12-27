-- Phase 10.1: Additive migration for PYQ session practice mode tracking (Timed vs Untimed)
-- Safe and non-destructive: preserves all existing student records.

ALTER TABLE public.mock_results
  ADD COLUMN IF NOT EXISTS practice_mode TEXT;

CREATE INDEX IF NOT EXISTS idx_mock_results_user_mock_id
  ON public.mock_results(user_id, mock_id);
