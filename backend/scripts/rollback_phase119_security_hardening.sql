-- ==============================================================================
-- Phase 11.9 Rollback Script (Non-Destructive)
-- Reverts structural policies/tables added in migrate_phase119_security_hardening.sql
-- without deleting payment history, user records, or assessment histories.
-- ==============================================================================

BEGIN;

DROP POLICY IF EXISTS "Users can view their own recovery events" ON public.student_concept_recovery_events;
DROP POLICY IF EXISTS "Service role full access recovery events" ON public.student_concept_recovery_events;
DROP POLICY IF EXISTS "Service role full access mock reconciliation audit log" ON public.mock_reconciliation_audit_log;
DROP POLICY IF EXISTS "Service role full access razorpay_orders" ON public.razorpay_orders;
DROP POLICY IF EXISTS "Service role full access razorpay_webhook_events" ON public.razorpay_webhook_events;

DROP TABLE IF EXISTS public.razorpay_webhook_events;
DROP TABLE IF EXISTS public.razorpay_orders;

DROP INDEX IF EXISTS public.idx_payments_razorpay_order_captured_uidx;
DROP INDEX IF EXISTS public.idx_chapter_quiz_user_submission_uidx;
DROP INDEX IF EXISTS public.idx_student_revisions_unique_session_uidx;

ALTER TABLE IF EXISTS public.mock_results
  DROP CONSTRAINT IF EXISTS chk_mock_results_non_negative_counts;
ALTER TABLE IF EXISTS public.chapter_quiz_attempts
  DROP CONSTRAINT IF EXISTS chk_chapter_quiz_non_negative_counts;

ALTER TABLE IF EXISTS public.payments
  DROP COLUMN IF EXISTS plan_id,
  DROP COLUMN IF EXISTS razorpay_event_id,
  DROP COLUMN IF EXISTS verified_at,
  DROP COLUMN IF EXISTS refunded_at,
  DROP COLUMN IF EXISTS refund_id,
  DROP COLUMN IF EXISTS metadata;

ALTER TABLE IF EXISTS public.users
  DROP COLUMN IF EXISTS entitlement_source,
  DROP COLUMN IF EXISTS password_reset_required,
  DROP COLUMN IF EXISTS password_format_migrated_at;

COMMIT;
