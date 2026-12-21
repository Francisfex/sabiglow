# SabiGlow — ARCHITECTURE

## Status
- MODULE 0: APPROVED (Corrected Revised Architecture)
- MODULE 1: IN PROGRESS — Foundation only
- This document is the single source of truth for architecture. If code disagrees with this document, code is wrong until founder approves a change.

## Product Structure — Three Connected Components (Do NOT Confuse Them)

### A. SabiGlow Android Mobile Application (MAIN PRODUCT)
- Real, installable Android app. NOT WebView. NOT PWA.
- Contains all customer features: Camera, Photo Studio, Video Studio, Templates, Trending, Accounts, Subs, Payments, Saved Projects, Settings.
- Tech: React Native + Expo + TypeScript + Expo Development Builds + EAS Build.
- Native modules where required (camera, video, GPU filters).
- Install: Download APK from official landing site, install, open like normal app.

### B. SabiGlow Public Landing Page + APK Download Website (SUPPORTING)
- Marketing + information + official APK download portal ONLY.
- Contains: Introduction, Features, Screenshots, Pricing, Download APK button, Install instructions, Version + Changelog, Support contact, Privacy Policy, Terms.
- Contains NO camera, NO editor, NO app features. It must NOT become a replacement for the Android app.
- Tech: Astro on Cloudflare Pages (Free subdomain in Module 1, NO domain purchase yet).

### C. SabiGlow Backend + Private Admin Dashboard (SUPPORTING)
- Backend: Supabase Auth + PostgreSQL + Storage + Edge Functions.
- Admin Dashboard: Limited Next.js / web app, private, for founder/admin only. NOT for customers.
- Contains: User stats, Subs, Payments, AI usage/cost, Templates, Trending, Audit logs, App versions.

## Monorepo Structure


## Android App Architecture


## Camera Architecture — VisionCamera 5 (CORRECTED, NOT LOCKED TO v4)

- Preferred candidate: VisionCamera 5.x
- Exact patch version: MUST be verified in Module 4 against selected Expo SDK + React Native New Architecture.
- v4 is NOT maintained. Do NOT use v4.
- v5 requires: Nitro Modules (react-native-nitro-modules + react-native-nitro-image), New Architecture enabled, Development Build (NOT Expo Go), no config plugin in v5.
- Frame Processors: Use Worklets API in v5. Every Frame MUST be disposed.
- Filters: Skia / GPU shaders for real-time colour + gentle smoothing.
- Face-aware: ML Kit Face Detection is candidate only. NO promise until Module 4 device test.
- Quality priorities (locked): Natural filters, preserve skin tone, gentle smoothing, good image quality, reliable capture, smooth on ordinary Android.
- Forbidden: Skin whitening, face distortion, face reshaping, AR makeup promise without testing.

## Video Architecture — Media3 Primary (CORRECTED)

- Primary: Android Media3 / MediaCodec via small native module — trim, compress, crop, basic filter, text overlay.
    - Why: Hardware-accelerated, smallest APK, best low-end performance, Apache-2.0, maintained by Google.
- Candidate for advanced filter graphs: munim-ffmpeg (Nitro, FFmpeg 9.0.2, LGPLv3 for FFmpeg part + Apache-2.0 bridge, no GPL codecs x264/x265).
    - Status: FEASIBLE BUT REQUIRES TESTING — verify APK size, export time, licensing note in Module 9.
- FFmpegKit: RETIRED 2 July 2026. DO NOT USE. FFmpegKitNext is source-only, DEFERRED.
- V1 limits (to be confirmed in Module 9 test): 30s max, 720p, H.264 MP4.
- AI Video: DEFERRED PENDING COST VALIDATION. Not enabled until Module 9 proves cost + economics.

## Photo Architecture
- Capture: VisionCamera photo output, highest available resolution.
- Edit: Skia color matrices / GPU filters, expo-image-manipulator for crop/resize.
- Text/Stickers: Skia layers, export via snapshot.
- Before/After: Slider + two layers.
- Save Filters ("My Look"): Filter JSON stored locally + in user_presets (Module 5).
- Export: JPG quality 90+, 1080x1920 for WhatsApp Status.
- Labelling rule: "Beauty Filter" vs "AI Enhance (Fal AI)" — NEVER claim Canvas filters = AI.

## Backend Architecture — Supabase

- Auth: Supabase Auth, Email/Password V1. Google / Phone OTP later (Phase 3, SMS cost).
- DB: PostgreSQL. RLS enabled on ALL tables. See DATABASE_SCHEMA.md (Module 1, design only).
- Storage: Supabase Storage, private buckets for user media. Signed URLs 60 min. No public bucket for user files.
- Edge Functions: Deno, server-side only. Limits: Free 150s wall-clock / 400s Pro, 2s CPU per worker (excludes async I/O), 256MB memory, 150s idle timeout → 504. See API_INTEGRATIONS.md.
- Async AI: NEVER single long sync request for video. Job creation → quota check → provider submit → webhook/polling → status → output. Duplicate prevention via idempotency_key. See API_INTEGRATIONS.md.
- Admin: is_admin check server-side, not hidden URL. All admin actions logged.

## Payments Architecture — Paystack (Test Mode in Dev)
- Checkout via Paystack Checkout (secure browser).
- Verification: Server calls Paystack verify API with secret (server only).
- Webhook: /paystack-webhook verifies HMAC SHA512 via x-paystack-signature. NEVER trust webhook without signature.
- Idempotency: paystack_reference unique — duplicate webhook cannot double-credit.
- Amounts in kobo. Plans: Weekly ₦500, Monthly ₦1,500, Yearly ₦12,000.
- Fees (Corrected, Verified): Local <₦2,500 = 1.5% only (₦100 waived). ₦500 → ₦7.50 fee, ₦492.50 settlement. ₦1,500 → ₦22.50 fee, ₦1,477.50 settlement. ₦12,000 → ₦280 fee, ₦11,720 settlement. VAT on fees NOT YET VERIFIED — verify in Module 10.
- NO live charges before Module 10 testing complete.

## Landing Architecture
- Astro on Cloudflare Pages. Free subdomain in Module 1. NO domain purchase.
- Lightweight (<1MB initial), mobile-first, fast on 3G / low data.
- APK download: File in Cloudflare R2 (when public distribution required), with version.json + SHA-256 + file size + changelog.
- See DEPLOYMENT.md for APK distribution steps (Module 1: preparation only).

## APK Signing + Updates
- App ID: com.sabiglow.app (proposed, lock in Module 1 mobile setup). MUST never change across updates.
- Signing: EAS-managed keystore + secure offline backup. NEVER in GitHub. If lost, users cannot update — must reinstall.
- versionCode: Integer, MUST increase every release. versionName: user-visible (1.0.0).
- EAS Update: JS/asset changes ONLY. Cannot update native code, permissions, SDK.
- New APK: Required for native changes, SDK upgrade, new permission, new native module.
- Android install of downloaded APK: REQUIRES user confirmation. Cannot silently auto-install. UI must explain.
- Data preservation: App data preserved on update IF same App ID + same signing key + versionCode increased. Critical data in Supabase, not only on device, so reinstall restores.

## Security Principles (See SECURITY.md)
- No secrets in Android app binary (it can be decompiled). Only Anon key in app.
- RLS on all tables. Service Role key ONLY in Edge Functions / server env, never in app.
- File validation: Photo max 10MB, Video max 50MB (V1). Allowed: JPG, PNG, WEBP, MP4, MOV. Reject SVG, executables.
- Rate limits + AI quotas enforced BEFORE calling Fal.
- Signed URLs, private buckets. User can delete own media + account.
- Privacy: Camera permission only when needed, explain why. No contacts / SMS / location needed.

## Cost Principles (See COST_MANAGEMENT.md)
- Free-first: GitHub Free, EAS Free (15+15 builds/mo), Pages Free, Supabase Free, R2 free allowance.
- Basic filters/editing/templates/video editing run LOCALLY — free, no AI cost.
- AI is async, limited, logged, kill-switch. No unlimited AI. No AI auto-enabled.
- Monitor usage. Upgrade only when actual usage / reliability / security / production need justifies.

## Decisions Log (See DECISIONS.md)
- D001: MediaPipe deferred — V1 uses lightweight / Skia + ML Kit candidate, not full MediaPipe.
- D002: AI limits mandatory — no unlimited AI at ₦1,500/mo pricing.
- D003: WhatsApp share via Share Sheet, not auto-post (no API exists).
- D004: PWA NOT main product — Real Android app is main product. Landing is separate.
- D005: VisionCamera v5 preferred, version verified in Module 4, NOT locked to v4.
- D006: FFmpegKit retired — Media3 primary, munim-ffmpeg candidate, FFmpegKitNext deferred.
- D007: Free-first — no domain, no paid subs in Module 1 without explicit approval.
- D008: Async AI jobs only — no long sync Edge Function for video.

## Status Labels Used in This Project
- VERIFIED: Tested / confirmed from official docs / real device test.
- FEASIBLE BUT REQUIRES TESTING: Plausible, but must pass real device test before marked done.
- NOT YET VERIFIED: Not confirmed — must verify in its module from official docs.
- DEFERRED PENDING COST OR PERFORMANCE VALIDATION: Retained feature, but not enabled until cost/performance proves sustainable.

## Next
- Next doc: ROADMAP.md (Step 4, one doc at a time).
