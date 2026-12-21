# SabiGlow — ROADMAP

## Status
- MODULE 0: APPROVED
- MODULE 1: IN PROGRESS — Foundation only
- This roadmap is the single source of truth for build order. Never skip a module. Never proceed until current module passes verification.

## Build Order — Android-First

### MODULE 0 — ARCHITECTURE VALIDATION
- Status: APPROVED (Corrected Revised Architecture)
- Deliverable: Architecture, costs, risks, decisions approved by founder.
- Exit: Founder says "Approved Corrected Module 0".

### MODULE 1 — FOUNDATION (CURRENT)
- Status: IN PROGRESS
- Scope: Monorepo structure, 10 docs, Expo / Landing / Admin skeletons (empty screens only), GitHub Free, EAS / Supabase / Cloudflare preparation (Free, no domain, no paid).
- NOT in scope: Camera, Editor, AI, Paystack live, Subs, product features.
- Exit: All docs exist, skeletons exist, GitHub push verified, no paid service activated, no critical errors.

### MODULE 2 — BACKEND + AUTHENTICATION
- Supabase project, schema (design in DATABASE_SCHEMA.md), RLS.
- Edge Functions skeleton (health check only, no AI yet).
- Mobile Auth: Register, Login, Password Recovery, Profile.
- Exit: User can register + login + see profile on real device, RLS tested.

### MODULE 3 — PREMIUM DESIGN SYSTEM (Mobile)
- Design tokens: Deep Plum / Rose / Blush, Typography, Bottom Tabs, Loading states.
- Screens: Home, Dashboard, Profile, Settings (shell only).
- Exit: App navigates smoothly on real device, no camera yet.

### MODULE 4 — GLOW CAMERA
- VisionCamera 5 (exact version verified at start of Module 4 against selected Expo SDK).
- Front/Rear, Capture, Beauty filters (Skia / GPU), Gentle smoothing, Save.
- Go/No-Go test on low-end device (Tecno / Infinix, 3GB RAM).
- Exit: Camera preview 30fps target, capture succeeds, filters look natural on melanin skin, no whitening, no crash.
- Fallback if VisionCamera fails: expo-camera + post-capture filters, retry camera next sprint.

### MODULE 5 — PHOTO STUDIO
- Gallery upload, Crop/Resize, Brightness/Contrast/Saturation/Sharpness, Text, Stickers, Before/After, Save Filters (My Look), Export.
- Exit: Edit + export 1080x1920 JPG works on real device.

### MODULE 6 — AI PHOTO ENHANCEMENT
- Fal AI verification FIRST: model ID, pricing, webhook signature, from official docs.
- Async job flow: create-ai-job, quota check, provider submit, webhook/polling, status, output, cost logging.
- Quota enforcement server-side. Kill-switch for admin.
- Exit: 1 AI photo works end-to-end, cost logged, quota enforced, failed job does NOT double-count.
- AI is DISABLED in beta until this module proves cost.

### MODULE 7 — TEMPLATE STUDIO
- Template engine (JSON): slots, timing, text, effect, music URL.
- Categories, Photo arrangements, Text animations, Previews, Export.
- Admin template management (web).
- Exit: User picks template, uploads 2-6 photos, exports video/image correctly.

### MODULE 8 — TRENDING HUB
- Trending homepage, Weekly templates, Featured, Song info.
- Admin updates (manual curation — NO TikTok scraping).
- Exit: Admin can publish weekly trending, app shows it.

### MODULE 9 — VIDEO STUDIO
- Video upload, Preview, Trim, Filters, Text, Music (royalty-free only), Export.
- Primary: Media3 / MediaCodec native module. Candidate: munim-ffmpeg (if Media3 cannot do required filter).
- Performance test: 30s, 720p, on low-end. Measure time + crash.
- AI Video: DEFERRED PENDING COST VALIDATION. Not enabled until cost proves sustainable. Must be marked Coming Soon honestly if not enabled, not fake.
- Exit: Trim + filter + export works on real low-end device.

### MODULE 10 — PAYMENTS
- Paystack Checkout (Test mode first, then Live only after testing).
- Verify API, Webhook HMAC, Weekly / Monthly / Yearly, Expiration, Usage enforcement.
- VAT on fees verification from Paystack Dashboard / support.
- Exit: Test payment succeeds, webhook updates subscription, expired sub loses Pro features, no live charge before testing complete.

### MODULE 11 — ADMINISTRATION
- Admin Dashboard (web, limited, private): User stats, Subs, Payments, AI usage/cost, Templates, Trending, Audit logs, App versions.
- Exit: Admin can manage app without direct DB access, all actions logged.

### MODULE 12 — PRODUCTION HARDENING
- Security test, Privacy Policy + Terms, Account deletion, Media deletion, Performance test, APK install test, Android testing on 3 devices, Production APK + Landing live.
- Exit: Privacy + Terms live on landing, deletion works, APK installs via R2 + SHA-256 verified.

### MODULE 13 — PUBLIC LAUNCH
- 20-30 real users, Feedback, Fix, Paid subs, WhatsApp/TikTok marketing, Creators, Measure retention + paying customers.
- Exit: Real users can use product without assistance, retention + paying measured.

## Status Labels
- VERIFIED: Tested / confirmed.
- FEASIBLE BUT REQUIRES TESTING: Plausible, must pass real device test.
- NOT YET VERIFIED: Must verify from official docs in its module.
- DEFERRED PENDING COST OR PERFORMANCE VALIDATION: Retained, not enabled until cost/performance proves sustainable.

## Next
- Next doc: DATABASE_SCHEMA.md (Step 5, one doc at a time).
