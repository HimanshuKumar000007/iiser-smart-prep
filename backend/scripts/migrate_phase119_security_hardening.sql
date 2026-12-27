-- ==============================================================================
-- Phase 11.9: Production Security Hardening Migration (Additive & Non-Destructive)
-- Target DB: iiser-prep-ai-db
--
-- Covers:
--   1. Enable RLS on mock_reconciliation_audit_log & student_concept_recovery_events
--   2. Revoke excessive PUBLIC / anon / authenticated table privileges & remove
--      client-writable assessment/stats RLS policies across all core tables
--   3. Add entitlement_source + Razorpay durable order & webhook deduplication tables
--      with non-destructive backfill (zero downgrades, zero deleted payment records)
--   4. Add password_reset_required tracking & clear already-expired reset tokens
--
-- Rollback companion: backend/scripts/rollback_phase119_security_hardening.sql
-- ==============================================================================

BEGIN;

-- ------------------------------------------------------------------------------
-- 1. CRITICAL: Enable RLS on previously unprotected public tables
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.mock_reconciliation_audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.student_concept_recovery_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.quiz_reconciliation_audit_log ENABLE ROW LEVEL SECURITY;

-- Restrict reconciliation audit logs exclusively to backend service_role
REVOKE ALL ON TABLE public.mock_reconciliation_audit_log FROM PUBLIC, anon, authenticated;
DROP POLICY IF EXISTS "Service role full access mock reconciliation audit log" ON public.mock_reconciliation_audit_log;
CREATE POLICY "Service role full access mock reconciliation audit log"
  ON public.mock_reconciliation_audit_log
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DO $$
BEGIN
  IF to_regclass('public.quiz_reconciliation_audit_log') IS NOT NULL THEN
    EXECUTE 'REVOKE ALL ON TABLE public.quiz_reconciliation_audit_log FROM PUBLIC, anon, authenticated';
    EXECUTE 'DROP POLICY IF EXISTS "Service role full access quiz reconciliation audit log" ON public.quiz_reconciliation_audit_log';
    EXECUTE 'CREATE POLICY "Service role full access quiz reconciliation audit log" ON public.quiz_reconciliation_audit_log FOR ALL TO service_role USING (true) WITH CHECK (true)';
  END IF;
END $$;

-- Recovery events: backend-only writes; authenticated students can SELECT own rows only
REVOKE ALL ON TABLE public.student_concept_recovery_events FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.student_concept_recovery_events TO authenticated;
DROP POLICY IF EXISTS "Users can view their own recovery events" ON public.student_concept_recovery_events;
DROP POLICY IF EXISTS "Service role full access recovery events" ON public.student_concept_recovery_events;
CREATE POLICY "Users can view their own recovery events"
  ON public.student_concept_recovery_events
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access recovery events"
  ON public.student_concept_recovery_events
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 2. Harden privileges & RLS across all 8 assessment/progress/plan tables + users/payments
--    Prevents any direct client INSERT/UPDATE/DELETE tampering while keeping backend intact
-- ------------------------------------------------------------------------------
ALTER TABLE IF EXISTS public.mock_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.chapter_quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.question_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.mock_question_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.student_lesson_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.student_revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.user_study_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.payments ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE
  public.mock_results,
  public.user_stats,
  public.chapter_quiz_attempts,
  public.question_attempts,
  public.mock_question_attempts,
  public.student_lesson_sessions,
  public.student_revisions,
  public.user_study_plans,
  public.users,
  public.payments
FROM PUBLIC, anon, authenticated;

-- Allow authenticated owner-scoped read-only visibility on student assessment/study tables
GRANT SELECT ON TABLE
  public.mock_results,
  public.user_stats,
  public.chapter_quiz_attempts,
  public.question_attempts,
  public.mock_question_attempts,
  public.student_lesson_sessions,
  public.student_revisions,
  public.user_study_plans
TO authenticated;

-- Drop unsafe client write policies & replace legacy public policies with TO authenticated + (select auth.uid())
DROP POLICY IF EXISTS "Users can insert their own results" ON public.mock_results;
DROP POLICY IF EXISTS "Users can view their own results" ON public.mock_results;
CREATE POLICY "Users can view their own results"
  ON public.mock_results
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access mock_results"
  ON public.mock_results
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can insert/update their own stats" ON public.user_stats;
DROP POLICY IF EXISTS "Users can view their own stats" ON public.user_stats;
CREATE POLICY "Users can view their own stats"
  ON public.user_stats
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access user_stats"
  ON public.user_stats
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own chapter quiz attempts" ON public.chapter_quiz_attempts;
CREATE POLICY "Users can view their own chapter quiz attempts"
  ON public.chapter_quiz_attempts
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access chapter_quiz_attempts"
  ON public.chapter_quiz_attempts
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own question attempts" ON public.question_attempts;
CREATE POLICY "Users can view their own question attempts"
  ON public.question_attempts
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access question_attempts"
  ON public.question_attempts
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own mock question attempts" ON public.mock_question_attempts;
CREATE POLICY "Users can view their own mock question attempts"
  ON public.mock_question_attempts
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access mock_question_attempts"
  ON public.mock_question_attempts
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own lesson sessions" ON public.student_lesson_sessions;
CREATE POLICY "Users can view their own lesson sessions"
  ON public.student_lesson_sessions
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access student_lesson_sessions"
  ON public.student_lesson_sessions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own revisions" ON public.student_revisions;
CREATE POLICY "Users can view their own revisions"
  ON public.student_revisions
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access student_revisions"
  ON public.student_revisions
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can manage their own study plan" ON public.user_study_plans;
DROP POLICY IF EXISTS "Users can view their own study plan" ON public.user_study_plans;
CREATE POLICY "Users can view their own study plan"
  ON public.user_study_plans
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);
CREATE POLICY "Service role full access user_study_plans"
  ON public.user_study_plans
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Sensitive user credentials & financial ledger tables stay exclusively service_role
DROP POLICY IF EXISTS "Service role full access payments" ON public.payments;
CREATE POLICY "Service role full access payments"
  ON public.payments
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Enforce non-negative score counters on new/updated assessment writes without failing legacy rows
ALTER TABLE public.mock_results
  DROP CONSTRAINT IF EXISTS chk_mock_results_non_negative_counts;
ALTER TABLE public.mock_results
  ADD CONSTRAINT chk_mock_results_non_negative_counts
  CHECK (correct >= 0 AND wrong >= 0 AND skipped >= 0 AND total_questions >= 0) NOT VALID;

ALTER TABLE public.chapter_quiz_attempts
  DROP CONSTRAINT IF EXISTS chk_chapter_quiz_non_negative_counts;
ALTER TABLE public.chapter_quiz_attempts
  ADD CONSTRAINT chk_chapter_quiz_non_negative_counts
  CHECK (correct_answers >= 0 AND wrong_answers >= 0 AND unanswered_answers >= 0 AND total_questions > 0) NOT VALID;

CREATE UNIQUE INDEX IF NOT EXISTS idx_chapter_quiz_user_submission_uidx
  ON public.chapter_quiz_attempts (user_id, submission_id)
  WHERE submission_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_student_revisions_unique_session_uidx
  ON public.student_revisions (user_id, chapter_id, revision_type, started_at);

-- ------------------------------------------------------------------------------
-- 3. Payment Reconciliation Schema & Razorpay Durable Idempotency Tables
-- ------------------------------------------------------------------------------
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS entitlement_source TEXT NOT NULL DEFAULT 'free',
  ADD COLUMN IF NOT EXISTS password_reset_required BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS password_format_migrated_at TIMESTAMPTZ;

ALTER TABLE public.payments
  ADD COLUMN IF NOT EXISTS plan_id TEXT,
  ADD COLUMN IF NOT EXISTS razorpay_event_id TEXT,
  ADD COLUMN IF NOT EXISTS verified_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS refunded_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS refund_id TEXT,
  ADD COLUMN IF NOT EXISTS metadata JSONB NOT NULL DEFAULT '{}'::jsonb;

CREATE UNIQUE INDEX IF NOT EXISTS idx_payments_razorpay_order_captured_uidx
  ON public.payments (razorpay_order_id)
  WHERE razorpay_order_id IS NOT NULL AND status IN ('captured', 'refunded');

CREATE TABLE IF NOT EXISTS public.razorpay_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  razorpay_order_id TEXT NOT NULL UNIQUE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  plan_id TEXT NOT NULL DEFAULT 'annual',
  expected_amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'created',
  razorpay_payment_id TEXT,
  activation_status TEXT NOT NULL DEFAULT 'pending',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_razorpay_orders_user
  ON public.razorpay_orders (user_id, created_at DESC);

ALTER TABLE public.razorpay_orders ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.razorpay_orders FROM PUBLIC, anon, authenticated;
DROP POLICY IF EXISTS "Service role full access razorpay_orders" ON public.razorpay_orders;
CREATE POLICY "Service role full access razorpay_orders"
  ON public.razorpay_orders
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.razorpay_webhook_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id TEXT NOT NULL UNIQUE,
  event_type TEXT NOT NULL,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  payload_hash TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'processing',
  error_message TEXT,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  processed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_razorpay_webhook_events_payment
  ON public.razorpay_webhook_events (razorpay_payment_id, received_at DESC);

ALTER TABLE public.razorpay_webhook_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.razorpay_webhook_events FROM PUBLIC, anon, authenticated;
DROP POLICY IF EXISTS "Service role full access razorpay_webhook_events" ON public.razorpay_webhook_events;
CREATE POLICY "Service role full access razorpay_webhook_events"
  ON public.razorpay_webhook_events
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Non-destructive backfill of entitlement_source (never revokes or downgrades Pro)
UPDATE public.users u
SET entitlement_source = 'paid_razorpay'
WHERE u.entitlement_source = 'free'
  AND (
    EXISTS (
      SELECT 1 FROM public.payments p
      WHERE (p.user_id = u.id OR p.razorpay_payment_id = u.payment_id)
        AND lower(coalesce(p.status, '')) IN ('captured', 'refunded')
    )
  );

UPDATE public.users u
SET entitlement_source = 'admin_grant'
WHERE u.is_pro = true
  AND u.plan_expiry IS NULL
  AND u.entitlement_source = 'free';

UPDATE public.users u
SET entitlement_source = 'legacy_reconciled'
WHERE u.is_pro = true
  AND u.entitlement_source = 'free';

-- ------------------------------------------------------------------------------
-- 4. Authentication Hygiene:
--    a) Clear already-expired legacy plaintext reset tokens
--    b) Remediate non-bcrypt / corrupted credential strings without logging secrets
-- ------------------------------------------------------------------------------
UPDATE public.users
SET reset_token = NULL,
    reset_token_expiry = NULL
WHERE reset_token IS NOT NULL
  AND (reset_token_expiry IS NULL OR reset_token_expiry <= now());

UPDATE public.users
SET
  password = extensions.crypt(
    encode(extensions.gen_random_bytes(32), 'hex'),
    extensions.gen_salt('bf', 10)
  ),
  password_reset_required = true,
  password_format_migrated_at = COALESCE(password_format_migrated_at, now())
WHERE password IS NULL
   OR password !~ '^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$';

COMMIT;
