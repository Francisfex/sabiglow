# SabiGlow — TESTING

## Status
- MODULE 1: Test plan defined. NO tests executed yet.
- Rule: Never claim test passed unless actually executed on real device / real service. No fake screenshots, no fake results.

## Test Devices (Required for Module 12, to be used earlier when possible)
- Low-end: Tecno Spark / Infinix Hot, 3GB RAM, Android 11-13 (PRIMARY — most users).
- Mid-range: Samsung A-series, 4-6GB RAM, Android 13-14.
- Flagship (if available): Any Samsung S / Pixel, for comparison only.
- Emulator is NOT enough. Real device test required for Camera + Video + Install.

## Test Types

### 1. Manual Device Test (Every Module)
- Install APK / Dev Build on real device.
- Walk through feature step-by-step, record result: PASS / FAIL + screenshot + device model + Android version.
- If FAIL, stop, diagnose, fix, retest. Never ignore critical error.

### 2. RLS Test (Module 2)
- User A creates profile / media / payment.
- User B (different login) tries to read User A's data via app + via Supabase query.
- Expected: DENIED. If User B can read, RLS FAILED — BLOCKER, do not proceed.

### 3. Camera Test (Module 4)
- Open Camera, preview appears within 3s.
- Front/Rear switch works, no crash.
- Capture succeeds, photo saved, photo looks natural, skin tone preserved, no whitening.
- Filter ON vs OFF: Before/After looks like same person.
- Performance: Preview 30fps target on low-end, 20fps minimum. If below 20fps, degrade to lighter filter + Low Performance Mode.
- Test on melanin skin tones (Fitzpatrick V-VI) specifically. If filter whitens, FAIL.

### 4. Photo Studio Test (Module 5)
- Upload JPG/PNG/WEBP, edit Brightness/Contrast/Saturation/Sharpness, Crop to 9:16 + 1:1, Add Text + Sticker, Before/After, Save Filter, Export.
- Export: JPG 1080x1920, quality 90+, opens in Gallery, shares to WhatsApp Status via Share Sheet.
- Invalid file (SVG, .exe, >10MB) rejected with clear message.

### 5. AI Photo Test (Module 6)
- 1 AI enhance: Job created, status polling works, output returned, cost logged, quota decreased by 1.
- Duplicate request (same idempotency_key): Returns existing job, no second Fal call.
- Quota exceeded: Returns 402/429, NO Fal call, NO cost.
- Failed job: Shows retry, quota NOT consumed, error message user-friendly.
- Fal webhook: Signature verified, duplicate webhook ignored.

### 6. Template Test (Module 7)
- Pick template, upload 2-6 photos, preview correct timing/text/music, export succeeds.
- Export opens in Gallery, shares via Share Sheet.

### 7. Trending Test (Module 8)
- Admin publishes weekly trending, app shows it within 1 min of refresh.
- No TikTok scraping — all content manually curated, royalty-free music only.

### 8. Video Test (Module 9)
- Upload 30s MP4, trim to 15s, apply filter, add text, add royalty-free music, export 720p MP4.
- Measure: Export time, crash rate, battery. If export >60s for 30s video on low-end, FAIL — reduce to 15s / lower quality.
- Invalid file (>50MB, wrong type) rejected.

### 9. Payment Test (Module 10)
- Paystack TEST mode: Pay with test card, verify API returns success, webhook updates subscription, user becomes Pro.
- Duplicate webhook: Sent twice, subscription credited ONCE.
- Expired sub: Pro features locked, user sees Renew.
- Wrong amount: Server rejects (client cannot set price).
- NO live card charge in test. Live only after test passes + founder approval.

### 10. Admin Test (Module 11)
- Non-admin user tries to open Admin Dashboard: DENIED.
- Admin action (e.g. disable user, update trending): Logged in admin_audit_logs.
- Admin can see AI cost total per day/week, can trigger kill-switch (disable AI for Free).

### 11. Install + Update Test (Module 12)
- Download APK from landing (R2), SHA-256 matches published hash.
- Install: Allow Unknown Sources, Install, Open — works, data preserved on update.
- Update: New version_code > old, same App ID + same signing key, update succeeds, data preserved.
- EAS Update: JS-only change applied without reinstall.

### 12. Deletion Test (Module 12)
- Delete media: Storage file deleted, DB row marked deleted, cannot be accessed via old signed URL.
- Delete account: Auth user deleted, Storage files deleted, DB rows deleted / anonymized, user cannot login.

## Test Recording Template (Use for Every Test)
- Date:
- Module:
- Device: (model + RAM + Android version)
- Build: (version_name + version_code / EAS Update ID)
- Steps:
- Expected:
- Actual:
- Result: PASS / FAIL
- Screenshot / Log:
- Notes:

## Definition of DONE for a Module
- All tests for that module PASS on real device.
- No critical errors remain.
- Docs updated (PROJECT_STATUS.md reflects reality).
- GitHub pushed.
- Founder confirms module works.

## Next
- Next doc: COST_MANAGEMENT.md (Step 9, one doc at a time).
