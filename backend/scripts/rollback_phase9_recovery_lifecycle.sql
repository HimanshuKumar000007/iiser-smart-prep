-- Rollback for Phase 9.1 Concept Recovery Lifecycle Migration

DROP INDEX IF EXISTS public.idx_recovery_events_user_recent;
DROP INDEX IF EXISTS public.idx_recovery_events_user_concept;
DROP TABLE IF EXISTS public.student_concept_recovery_events;
