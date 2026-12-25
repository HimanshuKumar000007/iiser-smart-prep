-- ==============================================================================
-- Phase 6.8 Non-Destructive Migration: Per-Module Progress Persistence
-- Purpose:
--   Adds an optional `module_progress` JSONB column on `student_lesson_sessions`
--   so newly added modules (e.g., Physics Ch 01 Modules 6 & 7) track completion
--   independently across logins/refreshes without altering legacy completions.
--
-- IMPORTANT:
--   Do not run automatically in production without explicit owner approval.
--   Backend code works identically pre- and post-migration using the safe
--   metadata fallback record inside `student_lesson_sessions`.
-- ==============================================================================

ALTER TABLE IF EXISTS public.student_lesson_sessions
  ADD COLUMN IF NOT EXISTS module_progress JSONB DEFAULT NULL;
