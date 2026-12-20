-- ==============================================================================
-- Non-destructive migration for genuine Study Plan Personalisation
-- Purpose:
--   1. Adds explicit nullable metadata columns alongside existing plan_data JSONB
--      so Supabase rows can query confirmation status without parsing JSONB.
--   2. Backfills confirmed vs legacy_starter rows conservatively without deleting
--      or resetting any existing student's completed checklist, slots, or steps.
-- IMPORTANT:
--   Do not execute against production without explicit owner approval.
--   Backend code stores personalisation metadata in plan_data JSONB so both
--   pre-migration and post-migration schemas operate without runtime breakage.
-- ==============================================================================

ALTER TABLE IF EXISTS public.user_study_plans
  ADD COLUMN IF NOT EXISTS personalisation_completed BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS personalisation_source TEXT,
  ADD COLUMN IF NOT EXISTS onboarding_preferences JSONB,
  ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMPTZ;

-- 1. Backfill confirmed custom plans (where id does not start with starter_ and id is non-empty)
UPDATE public.user_study_plans
SET
  personalisation_completed = true,
  personalisation_source = COALESCE(
    NULLIF(plan_data->>'personalisationSource', ''),
    'legacy_confirmed'
  ),
  confirmed_at = COALESCE(
    confirmed_at,
    NULLIF(plan_data->>'confirmedAt', '')::timestamptz,
    updated_at
  )
WHERE
  COALESCE(plan_data->>'id', '') <> ''
  AND plan_data->>'id' NOT LIKE 'starter_%'
  AND personalisation_completed = false;

-- 2. Tag unconfirmed starter_ rows transparently while preserving all progress columns
UPDATE public.user_study_plans
SET
  personalisation_completed = false,
  personalisation_source = COALESCE(personalisation_source, 'legacy_starter')
WHERE
  COALESCE(plan_data->>'id', '') LIKE 'starter_%'
  AND COALESCE((plan_data->>'confirmed')::boolean, false) = false;
