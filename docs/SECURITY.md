# SabiGlow — SECURITY

## Status
- MODULE 1: Rules defined. NO code secured yet. To be enforced in every module.
- If a feature cannot meet these rules, it does NOT ship.

## 1. Secrets — NEVER in Android App
- Android APK can be decompiled. Anyone can read strings in APK.
- FORBIDDEN in app code / app binary:
    - SUPABASE_SERVICE_ROLE_KEY
    - FAL_KEY / REPLICATE_API_TOKEN
    - PAYSTACK_SECRET_KEY / PAYSTACK_WEBHOOK_SECRET
    - Keystore (.jks / .keystore) + keystore passwords
    - Any private API key
- ALLOWED in app (public, safe by design):
    - NEXT_PUBLIC_SUPABASE_URL
    - NEXT_PUBLIC_SUPABASE_ANON_KEY (protected by RLS)
    - NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY (public key for checkout)
- Server secrets live ONLY in: Supabase Edge Function secrets + Vercel / server env (admin only) + EAS credentials (keystore).
- NEVER commit .env.local, .env, keystore, or secrets to GitHub. .gitignore MUST include them (to be verified in Module 1 GitHub step).
- NEVER paste real keys in chat. Use placeholders only.

## 2. Supabase Row Level Security (RLS)
- RLS enabled on ALL tables. No table publicly writable.
- User reads/updates ONLY own rows (auth.uid() = user_id).
- Service Role (Edge Functions only) writes for webhooks / AI jobs / admin.
- Admin: is_admin boolean checked SERVER-SIDE, not hidden URL, not client flag.
- Test in Module 2: User A must NOT read User B's profiles / media / payments / ai_jobs. If they can, RLS failed — BLOCKER.

## 3. File Validation
- Server validates on upload (Edge Function + Storage policy), not only in app.
- Limits V1: Photo max 10MB, Video max 50MB.
- Allowed MIME: image/jpeg, image/png, image/webp, video/mp4, video/quicktime (MOV).
- Reject: SVG (can contain scripts), executables, .apk, .zip, .html, unknown types.
- Reject if file size = 0, or extension does not match MIME.
- Storage: Private buckets for user media. No public bucket for user files.

## 4. Storage + Signed URLs
- Buckets: originals (private), processed (private), avatars (private), template-assets (public read, no user data).
- User files accessed ONLY via signed URLs, 60 min expiry.
- No direct public URL for user photos/videos.
- On user delete: Delete Storage files + DB rows (Module 12).

## 5. Payments — Paystack
- NEVER trust client-side "payment success" callback alone.
- Verification: Server calls Paystack verify API with secret.
- Webhook: Verify HMAC SHA512 via x-paystack-signature. If signature fails, reject, log, do NOT update subscription.
- Idempotency: paystack_reference UNIQUE. Duplicate webhook ignored.
- Test mode in development. NO live charges before Module 10 testing complete.
- Amounts checked server-side: amount_kobo must match plan price. Client cannot set price.

## 6. AI — Fal AI
- Fal key server-only in Edge Function secrets.
- Quota check BEFORE calling Fal. No quota = no Fal call.
- Every AI call logs ai_jobs row BEFORE provider call (cost_estimate_usd).
- Cost actual logged AFTER completion (cost_actual_usd).
- Kill-switch: Admin can disable AI for Free users / all users if cost >40% revenue (Module 11).
- User consent: Before first AI enhance, show consent: "Photos sent for AI enhancement are processed by Fal AI and not used for training (per Fal terms — to be verified in Module 6)."
- Failed jobs do NOT consume quota (unless invalid input).

## 7. Rate Limits
- To be enforced in Edge Functions (Module 2 / 6 / 10):
    - AI requests: max 10/hour per user (in addition to daily quota).
    - Exports: max 60/hour per user.
    - Auth attempts: max 5 failed logins / 15 min per IP/user (Supabase Auth default + custom if needed).
- If rate limit hit, return 429 with retry-after, do NOT process.

## 8. Permissions (Android)
- Request ONLY when needed, explain why:
    - Camera: When user opens Camera tab.
    - Photos / Media: When user picks from gallery or saves export.
    - Storage: When saving export (Android 13+ uses Photos permission, not legacy Storage).
- NEVER request: Contacts, SMS, Location, Phone, Microphone (unless video with audio — then explain, only for Video Studio).
- If user denies permission, show clear explanation + fallback to gallery upload. Never crash, never blank screen.

## 9. APK Signing + Distribution
- App ID: com.sabiglow.app (proposed, lock in mobile setup). Never change.
- Signing: EAS-managed keystore + secure offline backup. NEVER in GitHub.
- If keystore lost: Users cannot update, must reinstall (data loss). This is fatal — backup is mandatory.
- APK download: HTTPS ONLY. No HTTP.
- Integrity: SHA-256 published on landing + version.json + app_versions table. User can verify via sha256sum.
- EAS Update: JS/asset only, runtime version must match. No native change via OTA.

## 10. Privacy + Consent
- Privacy Policy + Terms MUST exist on landing page BEFORE launch (Module 12). No launch without them.
- Data collected: Name, email, photos/videos user uploads, usage logs, payment records (via Paystack, we do NOT store card numbers).
- Data NOT collected: Contacts, location, SMS, device contacts.
- Data use: Photos used ONLY to beautify / enhance as user requests. NOT used for training, NOT sold, NOT shared except to Fal AI for AI enhance (with consent) + Paystack for payment.
- User rights: User can download own data (Module 12), delete own media, delete account (deletes Auth + Storage + DB).
- Nigeria: NDPC (Nigeria Data Protection Commission) principles — data minimization, purpose limitation, consent, deletion.
- Children: Target 18-30. No feature designed for under-18. If user under 18, parent/guardian consent required (to be defined in Terms in Module 12).

## 11. Admin Security
- Admin Dashboard: Private, login required, is_admin check server-side.
- All admin actions logged in admin_audit_logs (who, what, target, when).
- Admin cannot read user passwords (Supabase hashes them). Admin cannot see Paystack secret / Fal key in UI.
- Admin cannot bypass quota for self without audit log.

## 12. Logging — What We Log / Do NOT Log
- LOG: user_id, action, timestamp, ai_jobs cost, payment reference, admin action, error type (sanitized).
- DO NOT LOG: Passwords, secrets, full card numbers, raw webhook payload with secrets, stack traces to user (log server-side only, show user-friendly message).

## 13. Incident Response (If Breach / Leak Suspected)
1. Rotate leaked key immediately (Supabase / Fal / Paystack Dashboard).
2. Revoke old key. Check audit logs for misuse.
3. Notify affected users if personal data exposed (per NDPC).
4. Document incident in DECISIONS.md + SECURITY.md update.
5. Do NOT hide leak. Fix + disclose.

## Next
- Next doc: TESTING.md (Step 8, one doc at a time).
