# SabiGlow — API_INTEGRATIONS

## Status
- MODULE 1: Design only. NO API keys created yet. NO service connected yet.
- All keys below are PLACEHOLDERS. Never paste real keys in chat or commit them to GitHub.
- Exact model IDs / pricing must be re-verified from official docs in the module that implements them.

## 1. Supabase (Auth + DB + Storage + Edge Functions)

### What It Does
- Auth: Email/Password V1, sessions via JWT.
- DB: PostgreSQL + RLS.
- Storage: Private buckets + signed URLs.
- Edge Functions: Deno server-side functions for AI + Paystack + app-version.

### Keys
- NEXT_PUBLIC_SUPABASE_URL — Safe in app (public URL).
- NEXT_PUBLIC_SUPABASE_ANON_KEY — Safe in app (public, protected by RLS).
- SUPABASE_SERVICE_ROLE_KEY — SERVER ONLY. NEVER in Android app. NEVER in GitHub. Only in Edge Function secrets / server env.
- Status: NOT YET VERIFIED — Create Supabase project in Module 1 Step (preparation only), verify URL + keys in Module 2.

### Edge Functions (To Be Built in Modules 2, 6, 10)
- GET /health — Returns ok:true, no secrets. For testing connection.
- POST /create-ai-job — Auth + quota check + create ai_jobs row, return job_id immediately. No AI call yet.
- POST /process-ai-job — Background / scheduled, submit to Fal AI, set status=running.
- POST /fal-webhook — Fal completion. Verify Fal signature/secret (verify in Module 6). Update job, save output, log cost.
- GET /get-ai-job?id=xxx — Polling. Return status, progress, output signed URL (only when succeeded).
- POST /paystack-verify — Verify transaction with Paystack secret (server only).
- POST /paystack-webhook — Verify HMAC SHA512 via x-paystack-signature. Update subscriptions/payments. Idempotent via paystack_reference.
- GET /app-version — Return latest version_name, version_code, apk_url, sha256, changelog, is_mandatory.

### Edge Function Limits (VERIFIED from Supabase Docs, Dec 2026)
- Memory: 256MB
- Wall-clock: Free 150s, Pro 400s (total time including waiting)
- CPU: 2s per worker (excludes async I/O waiting)
- Idle timeout: 150s = 504 Gateway Timeout if no response
- Function size: 20MB via CLI, 5MB via Dashboard
- Rule: Edge Functions do ORCHESTRATION (auth, validation, calling Fal, DB writes), NOT heavy image/video processing in-function.

## 2. Fal AI (AI Enhancement — Server-Side Only)

### What It Does
- AI Photo Enhance: Upscale / denoise / sharpen photo, preserve identity.
- AI Video Enhance: Upscale video (DEFERRED until Module 9 cost validation).

### Keys
- FAL_KEY — SERVER ONLY. NEVER in Android app. NEVER in GitHub. Only in Edge Function secrets.
- Status: NOT YET VERIFIED — Model ID, pricing, webhook signature, input schema MUST be verified from Fal docs in Module 6 before any code calls Fal.

### Async Job Flow (Locked)
1. App calls create-ai-job (auth + quota check, create row, return job_id).
2. Background function submits to Fal with webhook_url to /fal-webhook (if supported) + stores provider_job_id.
3. App polls get-ai-job every 3-5s (photo) / 10s (video), backoff, max 5 min photo / 15 min video.
4. Fal webhook (or polling worker via pg_cron) updates job to succeeded/failed, saves output to Storage, logs cost_actual_usd.
5. Failed jobs: retry max 2 for transient errors only. Quota NOT consumed for failed jobs (unless invalid input).
6. Duplicate prevention: idempotency_key UNIQUE (user + media + job_type + params_hash). Same key returns existing job, no second Fal call.

### Cost Estimates (NOT VERIFIED — Verify in Module 6)
- Photo: $0.01 - $0.04 / image (estimate)
- Video: $0.05 - $0.20 / second (estimate, 30s = $1.50 - $6.00)
- DO NOT lock quotas until Module 6 cost calculation is complete. No unlimited AI.

### Labelling Rule
- UI must say "AI Enhance (Fal AI)" for real AI. Canvas filters are "Beauty Filter", NOT AI.

## 3. Paystack (Payments — Test Mode in Dev)

### What It Does
- Checkout, Transaction verification, Webhooks, Subscriptions.

### Keys
- NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY — Safe in app (public key for checkout).
- PAYSTACK_SECRET_KEY — SERVER ONLY. NEVER in Android app.
- PAYSTACK_WEBHOOK_SECRET — SERVER ONLY, for HMAC verification.
- Status: NOT YET VERIFIED — Create Paystack account + test keys in Module 10 preparation. Use TEST mode in development. NO live charges before Module 10 testing complete.

### Flows (To Be Built in Module 10)
- Checkout: App opens Paystack Checkout (secure browser) with amount_kobo, reference, plan, user_id.
- Verify: Edge Function calls Paystack verify API with secret, checks amount + reference + status=success.
- Webhook: Edge Function verifies HMAC SHA512, checks paystack_reference UNIQUE, updates payments + subscriptions. Duplicate webhook ignored.
- Plans: Weekly 500 NGN, Monthly 1500 NGN, Yearly 12000 NGN. Amounts in kobo.
- Fees (Corrected, Verified): Local under 2500 NGN = 1.5% only. 500 NGN = 7.50 fee. 1500 NGN = 22.50 fee. 12000 NGN = 280 fee. VAT on fees NOT YET VERIFIED — verify in Module 10.

## 4. Cloudflare (Landing + APK Distribution)

### Cloudflare Pages (Landing)
- Hosting for Astro landing site. Free subdomain in Module 1. NO domain purchase.
- Deploy from GitHub. Lightweight, mobile-first.
- Status: NOT YET VERIFIED — Create Pages project in Module 1 preparation (empty site only).

### Cloudflare R2 (APK Distribution)
- Storage for APK files + version.json + changelog. NOT for user photos/videos.
- Pricing (Verified Dec 2026): Standard $0.015/GB-month (rising to $0.0185 for new subs from Jan 2027), Class A $4.50/million, Class B $0.36/million, Egress FREE. Free tier: 10GB + 1M Class A + 10M Class B / month.
- Each release = new object: sabiglow-v1.0.0.apk, sabiglow-v1.0.1.apk, etc. Never overwrite same version.
- Integrity: SHA-256 published in version.json + landing page + app_versions table.
- Status: NOT YET VERIFIED — Create R2 bucket only when public APK distribution required (Module 12). Not needed in Module 1.

## 5. Expo / EAS (Android Builds + OTA Updates)

### What It Does
- EAS Build: Cloud builds for signed APK/AAB. EAS Update: OTA for JS/asset changes.
- Status: NOT YET VERIFIED — Create EAS project in Module 1 preparation (no build yet).

### Pricing (Verified Dec 2026)
- Free: $0, 15 Android + 15 iOS builds/month, 1000 OTA MAUs, low-priority queue, 45-min timeout.
- Starter: $19/mo + usage, $45 build credit, 3000 OTA MAUs.
- Production: $199/mo + usage, $225 build credit, 50000 OTA MAUs.
- Past credit: Android $1/$2, iOS $2/$4 per build. OTA past allowance $0.005/MAU on paid.
- Rule: Stay on Free. Batch changes. Use OTA for JS-only changes to save builds. Upgrade only with founder approval + real usage.

### Signing
- EAS-managed keystore + secure offline backup. NEVER in GitHub.
- App ID: com.sabiglow.app (proposed, lock in mobile setup). Never change.
- versionCode must increase every release. versionName user-visible.

## 6. WhatsApp Sharing (Honest Limitation)
- NO official API to auto-post to WhatsApp Status.
- Method: navigator.share() / Android Share Sheet + Download fallback.
- UI must say: "Share to WhatsApp Status (via Share Sheet)" — NOT "Auto-post".
- Status: VERIFIED limitation.

## 7. What Is NOT Used
- FFmpegKit: RETIRED, DO NOT USE.
- WebView-wrapped website as main product: FORBIDDEN.
- PWA as main product: FORBIDDEN (landing is separate).

## Next
- Next doc: SECURITY.md (Step 7, one doc at a time).
