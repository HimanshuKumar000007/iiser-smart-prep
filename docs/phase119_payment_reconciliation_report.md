# Phase 11.9 Payment & Credential Reconciliation Report

**Database:** `iiser-prep-ai-db` (`cjobsjdwmxbdzebohvzr`, `ap-south-1`)  
**Generated Before Corrective Migrations:** 2026-12-27 UTC  
**Policy:** Non-destructive audit only. Zero memberships revoked, zero payment rows deleted, and zero student assessment histories modified.

---

## 1. Payment Audit Summary

| Metric | Observed Count | Status |
|---|---:|---|
| Total rows in `public.payments` | 171 | Verified |
| Rows with `status = 'captured'` | 171 | Verified |
| Distinct `razorpay_order_id` (captured) | 171 | 0 duplicates |
| Distinct `razorpay_payment_id` (captured) | 171 | `UNIQUE` constraint intact |
| Payments referencing a missing `public.users(id)` | 1 | Exception #1 |
| Active/grant Pro accounts (`is_pro = true`) total | 38 | Preserved |
| Pro accounts without `plan_expiry` | 1 | Exception #2 |
| Active Pro accounts without matching captured `payments` row | 2 (`1` admin + `1` student) | Exception #2 & #3 |

### Historical Capture Distribution (`public.payments`)

| Status | Amount (paise) | Currency | Source | Count | Notes |
|---|---:|---|---|---:|---|
| `captured` | 39900 (₹399) | INR | `webhook` | 137 | Historical ₹399 promotional pricing |
| `captured` | 59900 (₹599) | INR | `webhook` | 18 | Current IAT 2027 annual ₹599 pricing |
| `captured` | 89900 (₹899) | INR | `webhook` | 8 | Historical ₹899 pricing tier |
| `captured` | 49900 (₹499) | INR | `webhook` | 6 | Historical 6-month / ₹499 pricing tier |
| `captured` | 129900 (₹1299) | INR | `webhook` | 1 | Historical ₹1299 pricing tier |
| `captured` | 39900 (₹399) | INR | `verify-payment` | 1 | Exception #1 (missing `user_id`) |

---

## 2. Exception Investigation & Disposition

### Exception 1 — Captured Payment Referencing a Deleted User (`1` row)
- **Payment Record:** `payments.id = e3cac8e1-5aa2-4b01-9726-12590da93677`
- **Order / Payment ID:** `order_Sq59SdJ1zqeHd5` / `pay_Sq5AHoGnR1aeHV` (`₹399`, `source = verify-payment`, created `2026-05-16 15:19:04Z`)
- **Missing User ID:** `afe890e4-86f7-4926-a7c6-fe5b9b4e1f97` (`0` rows in `users`, `0` rows in `mock_results`), email `vaq***@gmail.com`
- **Root Cause:** Timeline correlation shows manual support debugging between `16:45Z` and `17:04Z` on `2026-05-16`: the original user row (`afe890e4-...`) was deleted after payment capture, and the student subsequently re-registered at `2026-05-16 17:03:47Z` as `10667835-0e7d-4534-8d4a-4fdd5bcbf3f1` with the exact same email (`exact_case_match = true`, currently `FREE`, `payment_id = null`).
- **Action:** Retain `payments` row untouched as historical financial ledger evidence (`user_id` remains `afe890e4-...` unless manually relinked by operations; no automatic deletion or unrequested upgrade).

### Exception 2 — Pro Account Without Expiry Date (`1` row)
- **User Record:** `users.id = f3f0f18f-f5c2-43e1-8f34-455aba75acc6` (`rdx***@gmail.com`)
- **State:** `plan = 'PRO'`, `is_pro = true`, `plan_expiry = NULL`, `payment_id = NULL`, `0` captured payments.
- **Root Cause:** Platform administrator / owner account granted permanent internal Pro access without an automatic Razorpay checkout order.
- **Action:** Preserve `is_pro = true` and `plan_expiry = NULL`; backfill `entitlement_source = 'admin_grant'` to distinguish internal/administrative access from paid checkouts.

### Exception 3 — Active Pro Account Without Captured Payment Row (`1` student row)
- **User Record:** `users.id = e9821e45-a7e5-4108-a961-14e0019d0902` (`pur***@gmail.com`, created `2026-03-03`)
- **State:** `plan = 'PRO'`, `is_pro = true`, `plan_expiry = '2027-08-11 11:43:54'`, `payment_id = 'pay_SbQvPNWVQRbkSQ'`, `0` rows in `payments`.
- **Root Cause:** Legacy manual/pre-ledger grant before `payments` capture recording stabilized; `6` additional legacy `FREE` accounts from Apr–May 2026 (`c5f076bf`, `a66c9515`, `2bc7bf27`, `9800799e`, `9336dd81`, `5a86fd5b`) also carry `users.payment_id = 'pay_SbQvPNWVQRbkSQ'` from legacy manual troubleshooting.
- **Action:** Preserve membership (`is_pro = true`, `plan_expiry = 2027-08-11`) untouched and backfill `entitlement_source = 'legacy_reconciled'` on `e9821e45-...`. Paid accounts backed by `public.payments` rows receive `entitlement_source = 'paid_razorpay'`.

---

## 3. Authentication Credential Format Audit (`5,174` Users)

| Classification | Count | Handling Policy |
|---|---:|---|
| Strict 60-char bcrypt (`$2b$10$...`) | 5,171 | Compliant — unchanged |
| Non-bcrypt / corrupted format anomalies | 3 | Detailed below |

### Anomalous Records (No Secret Values Logged)
1. `5a86fd5b-916a-43ca-ac17-f023c9b4e10f` (`use***@gmail.com`, created `2026-05-16 16:45:49Z`, `FREE`, `0` mocks, `0` quizzes): 5-character ASCII plaintext string stored directly during manual troubleshooting.
2. `4a044700-93be-401c-b817-76e23ee1ef76` (`vaq***@gmail.com`, created `2026-05-16 16:52:54Z`, `FREE`, `payment_id = 'manual_admin_upgrade'`, `0` mocks, `0` quizzes): 10-character ASCII plaintext string stored directly during manual troubleshooting.
3. `65206f95-fde4-435f-9b15-b3f41192c9f4` (`g24***@gmail.com`, created `2026-07-19 06:21:29Z`, `FREE`): 62-character `$2b$` string with trailing whitespace (`trimmed_len = 61`), structurally invalid for `bcrypt.compare`.

**Remediation:** None of the 3 accounts can authenticate with bcrypt currently. In the security migration:
- Replace each invalid/plaintext `password` column with a cryptographically random 60-char bcrypt hash (removing all non-bcrypt/plaintext values cleanly while keeping login disabled until reset).
- Flag `password_reset_required = true` and `password_format_migrated_at = now()` so affected owners recover safely via the hardened, single-use `/forgot-password` → `/reset-password` flow.
- Clear all `35` already-expired plaintext `reset_token` entries (`max_reset_expiry = 2026-11-02`, `0` active unexpired tokens) and store only SHA-256 hashes of future reset tokens.

---

## 4. Post-Migration Verification (`2026-12-27 UTC`)

- `migrate_phase119_security_hardening.sql` validated inside a transaction dry run (`ROLLBACK`) and then applied cleanly to `iiser-prep-ai-db`.
- **RLS Coverage:** `14 / 14` public tables have `relrowsecurity = true` (`0` disabled).
- **Grants & Policies:** `0` grants remaining to `anon` or `PUBLIC`; `0` authenticated write grants (`INSERT`/`UPDATE`/`DELETE`); `23` policies configured across public tables. Live HTTP PostgREST `anon` requests return `HTTP 401` across all protected/internal tables.
- **Data Integrity Preserved:** `171 / 171` captured payments intact, `38 / 38` Pro accounts intact (`36` `paid_razorpay`, `1` `admin_grant`, `1` `legacy_reconciled`).
- **Credential & Token Hygiene:** `5,174 / 5,174` users now hold strict 60-character bcrypt hashes (`password_reset_required = true` set on the `3` remediated accounts), and `0` plaintext or expired `reset_token` rows remain (`0` non-null tokens).
- **Supabase Security Advisor:** Re-checked after migration; `0` `ERROR` findings (`rls_disabled_in_public` cleared) and `0` `INFO` findings (`rls_enabled_no_policy` cleared). Remaining finding is 1 `WARN` (`auth_leaked_password_protection` for built-in GoTrue Auth, whereas student auth uses `public.users`).
