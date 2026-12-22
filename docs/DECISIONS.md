# SabiGlow — DECISIONS

## Status
- MODULE 0: APPROVED (Corrected Revised Architecture)
- MODULE 1: IN PROGRESS — Foundation only
- Rule: If architecture must change, add new decision here with reason + founder approval. Never silently change architecture.

## D001 — MediaPipe Deferred
- Date: Module 0
- Decision: Do NOT use full MediaPipe Face Mesh for live camera in V1.
- Reason: Heavy (15-30MB), lags on low-end Android, drains battery.
- Alternative: Canvas / Skia + lightweight detection for V1. ML Kit face detection candidate in Module 4, optional toggle.

## D002 — AI Limits Mandatory
- Date: Module 0
- Decision: AI Enhance is limited per plan. No unlimited AI at 1500 NGN/mo pricing.
- Reason: AI cost per photo $0.01-$0.04 (estimate), per video $1.50-$6.00 for 30s (estimate). Unlimited would bankrupt product.
- Quotas: NOT locked yet. To be finalized in Module 6 after cost verification. Illustrative only until then.

## D003 — WhatsApp Sharing via Share Sheet
- Date: Module 0
- Decision: Use Android Share Sheet (navigator.share() / system share) + Download fallback.
- Reason: WhatsApp has no official auto-post to Status API. Claiming auto-post would be false.
- UI must say: "Share to WhatsApp Status (via Share Sheet)".

## D004 — Real Android App, NOT PWA / WebView
- Date: Module 0 Revised
- Decision: Main product is REAL installable Android app. PWA / WebView-wrapped website FORBIDDEN as main product.
- Reason: Real camera, real GPU filters, real video encoding, real install experience. Landing is separate supporting product.

## D005 — VisionCamera v5 Preferred, Version Verified in Module 4
- Date: Module 0 Corrected
- Decision: VisionCamera 5.x is preferred candidate. v4 is NOT maintained, DO NOT use v4.
- Reason: v5 is Nitro rewrite, New Architecture, different API. Exact patch version MUST be verified in Module 4 against selected Expo SDK.
- Status: FEASIBLE BUT REQUIRES TESTING — Not verified until Development Build succeeds on real device in Module 4.

## D006 — Video: Media3 Primary, FFmpegKit Retired
- Date: Module 0 Corrected
- Decision: Primary video = Android Media3 / MediaCodec via native module. FFmpegKit DO NOT USE (retired 2 July 2026). FFmpegKitNext DEFERRED (source-only, heavy build burden).
- Candidate: munim-ffmpeg (Nitro, FFmpeg 9.0.2, LGPLv3 + Apache-2.0 bridge, no GPL codecs) — FEASIBLE BUT REQUIRES TESTING in Module 9.
- Reason: Hardware acceleration, smallest APK, best low-end performance, Apache-2.0 for Media3, no GPL risk.

## D007 — Free-First Financial Policy
- Date: Module 0 Approved / Module 1
- Decision: Use Free plans where technically + commercially appropriate. NO domain purchase in Module 1. NO paid sub without founder explicit approval. NO payment details entered on founder's behalf.
- Approved Free: GitHub Free, EAS Free (15+15 builds/mo), Cloudflare Pages Free, Supabase Free, R2 free allowance when needed.
- Free plans NOT suitable forever — monitor usage, upgrade only when actual usage / reliability / security / production need justifies.

## D008 — Async AI Jobs Only
- Date: Module 0 Corrected
- Decision: Lengthy AI = async job only. NEVER single long sync Edge Function for video.
- Reason: Edge Functions limits: Free 150s wall-clock / 400s Pro, 2s CPU (excludes async I/O), 256MB, 150s idle timeout = 504. Video AI takes 2-5 min.
- Flow: create-ai-job → quota check → provider submit → webhook/polling → status → output. Duplicate prevention via idempotency_key. Cost logged before + after.

## D009 — Paystack Fees Corrected
- Date: Module 0 Corrected
- Decision: Use corrected fees: Local under 2500 NGN = 1.5% only (100 NGN waived). 500 NGN = 7.50 fee. 1500 NGN = 22.50 fee. 12000 NGN = 280 fee.
- Reason: Previous 122 NGN fee for 1500 NGN was wrong. VAT on fees NOT YET VERIFIED — verify in Module 10.

## D010 — Expo Pricing Corrected
- Date: Module 0 Corrected
- Decision: EAS Free = 15 Android + 15 iOS builds/month, NOT 20-30. Starter $19/mo + usage ($45 credit). Production $199/mo + usage ($225 credit).
- Reason: Official Expo pricing page, Dec 2026. Do NOT promise 20-30 free builds.

## D011 — Storage Split: Supabase + R2
- Date: Module 0 Corrected
- Decision: Supabase for app data + private user media. Cloudflare R2 for APK distribution + versioned release files ONLY. NOT for user photos/videos.
- Reason: Supabase Free is NOT unlimited production storage. R2 egress FREE, ideal for APK downloads. R2 free tier: 10GB + 1M Class A + 10M Class B / month.

## D012 — APK Update Strategy Distinguished
- Date: Module 0 Corrected
- Decision: EAS Update = JS/asset changes ONLY. New signed APK = native changes, SDK upgrade, new permission, new native module.
- Android APK install REQUIRES user confirmation. Cannot silently auto-install.
- Same App ID (com.sabiglow.app proposed), same signing key, increasing versionCode required for update + data preservation.

## D013 — Camera Quality Is Core
- Date: Module 0 Corrected
- Decision: SabiGlow must NOT become basic filter app. Camera + Photo Studio are core.
- Priorities: Natural filters, preserve skin tone, gentle smoothing, good image quality, reliable capture, smooth on ordinary Android.
- Forbidden: Skin whitening, face distortion, face reshaping, Snapchat AR makeup promise without testing.

## D014 — AI Video Deferred Pending Cost Validation
- Date: Module 0 Corrected
- Decision: AI Video retained as feature, but DEFERRED until Module 9 proves cost + economics sustainable.
- Reason: 30s video estimate $1.50-$6.00 could eat entire monthly subscription. Must verify actual cost before enabling. If not enabled at launch, mark Coming Soon honestly, not fake.

## D015 — Module 0 Approved, Module 1 Authorized
- Date: Module 1 Start
- Decision: Founder approved Corrected Revised Module 0. Authorized Module 1 — Foundation ONLY.
- Module 1 limits: No camera, no editor, no AI, no Paystack live, no subs, no product features. Foundation + docs + skeletons only.
- Free-first, no domain, no paid subs in Module 1.

## Next
- Next step: Mobile app skeleton (Expo, empty screen only) — Step 12, NOT Module 2.


## Module 3 — Design & Navigation (Dec 2026)
Implemented: tokens, AppButton/AppCard/AppHeader/SafeScreen/EmptyState/ComingSoon, BrandIntro 1.5-2.5s light, Home dashboard, MainTabs safe-area + Home FAB, Me profile with Module 2 Coming Soon labels. Preserved: Camera/Edit/Templates/Trending engines. Deps added: react-native-safe-area-context, expo-linear-gradient. tsc PASS. Device test + EAS Preview build pending owner verification. Modules 1/2 remain incomplete, Modules 4-13 not started.
