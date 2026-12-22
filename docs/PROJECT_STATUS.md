# SabiGlow — PROJECT_STATUS

## Product
- **Name:** SabiGlow
- **Tagline:** Your Glow. Your Style. Your Status.
- **Type:** REAL Android Application (NOT WebView, NOT PWA as main product)
- **Landing Website:** Separate Astro site on Cloudflare Pages (marketing + APK download only)
- **Admin Dashboard:** Separate limited web app (private, NOT customer product)
- **Backend:** Supabase (Auth + PostgreSQL + Storage + Edge Functions)

## Current Status
- **MODULE 0:** APPROVED — Corrected Revised Architecture approved by founder
- **MODULE 1:** IN PROGRESS — Foundation only
- **MODULES 2-13:** NOT STARTED

## Module 1 — Foundation — Checklist
- [x] Step 1: Termux tools verified (Node v26.4.0, npm 11.20.0, Git 2.56.0)
- [x] Step 1: Monorepo folders created: apps/mobile, apps/landing, apps/admin, supabase, docs
- [ ] Step 2: PROJECT_STATUS.md created (this file)
- [ ] ARCHITECTURE.md created
- [ ] ROADMAP.md created
- [ ] DATABASE_SCHEMA.md created (schema design only, no tables created yet)
- [ ] API_INTEGRATIONS.md created
- [ ] SECURITY.md created
- [ ] TESTING.md created
- [ ] COST_MANAGEMENT.md created
- [ ] DEPLOYMENT.md created
- [ ] DECISIONS.md created
- [ ] Mobile app skeleton (Expo, empty screen only)
- [ ] Landing skeleton (Astro, 1 page only)
- [ ] Admin placeholder + supabase folder structure
- [ ] GitHub repo created + first commit + push (Free, no secrets)
- [ ] EAS / Supabase / Cloudflare Pages preparation documented (Free, no domain, no paid)
- [ ] Module 1 verification passed

## Explicitly NOT Done (Do NOT claim these are done)
- [ ] Auth / Login / Register (Module 2)
- [ ] Camera / Beauty Filters (Module 4)
- [ ] Photo Studio / Photo Editor (Module 5)
- [ ] AI Photo Enhancement (Module 6) — DISABLED until cost verified
- [ ] Template Studio (Module 7)
- [ ] Trending Hub (Module 8)
- [ ] Video Studio / AI Video (Module 9) — AI Video DEFERRED pending cost validation
- [ ] Paystack Payments — Test mode only in Module 10, NO live charges yet (Module 10)
- [ ] Admin Dashboard functionality (Module 11)
- [ ] Production Hardening / Launch (Modules 12-13)

## Approved Architecture (Summary — See ARCHITECTURE.md for full)
- Android: React Native + Expo + TypeScript + Expo Development Builds + EAS Build
- Camera: VisionCamera 5 as preferred candidate — exact version to be verified in Module 4 against selected Expo SDK. No face-aware promise until tested.
- Video: Android Media3 / MediaCodec primary. FFmpegKit NOT to be used. munim-ffmpeg is candidate only.
- Backend: Supabase Auth + PostgreSQL + RLS + Storage + Edge Functions (async AI jobs)
- AI: Fal AI, subject to model + pricing verification. NO secrets in Android app.
- Payments: Paystack, Test mode in development, server-side verify + webhook HMAC.
- Landing: Astro on Cloudflare Pages (Free subdomain, NO domain purchase in Module 1)
- APK Distribution: EAS Build for testing, Cloudflare R2 for public APK when required.
- Repo: GitHub Free, monorepo.

## Free-First Financial Policy (Locked)
- Use Free plans where technically + commercially appropriate.
- Approved for Module 1: GitHub Free, Expo EAS Free (15 Android + 15 iOS builds/month), Cloudflare Pages Free, Supabase Free, R2 free allowance when needed.
- NO domain purchase in Module 1. Use free Cloudflare Pages subdomain.
- NO paid subscription without founder explicit approval.
- NO payment details entered on founder's behalf.
- Free plans are NOT suitable forever — monitor usage, upgrade only when actual usage / reliability / security / production need justifies it.
- AI costs: Basic filters + editing + templates run LOCALLY. No photo sent to Fal AI automatically. AI disabled in beta until cost verified. No unlimited AI.

## Beta Strategy
- Target: 20-30 real testers.
- Testers evaluate: Installation, Camera reliability, Natural filters, Photo editing, Export quality, Templates, Speed, Stability on ordinary Android.
- Paystack Test mode only. Do NOT charge real customers before Module 10 testing is complete.

## Development Rules (All 14 Retained)
1. Never skip a module.
2. Never claim unfinished feature is complete.
3. Inspect existing files before overwriting.
4. Explain commands before asking to execute.
5. Never delete important files without explaining consequences.
6. Never expose API keys / privileged credentials.
7. Never put service-role / Fal / Paystack secret keys in Android app.
8. Never claim test passed unless actually executed.
9. Never ignore unresolved critical errors.
10. Never proceed to next module before current module passes verification.
11. Maintain all project documentation.
12. Keep GitHub updated.
13. Back up working code before major changes.
14. Verify costs + permissions before enabling external services.
Plus: No unnecessary paid services. No unlimited expensive AI. No unlicensed music. No false WhatsApp auto-post claims. No fake screenshots / test results. Test on real Android.

## Last Updated
- Module 1, Step 2 — Foundation in progress.
- Next: Create ARCHITECTURE.md (Step 3, one doc at a time).


## Module 3 — Design & Navigation (Dec 2026)
Implemented: tokens, AppButton/AppCard/AppHeader/SafeScreen/EmptyState/ComingSoon, BrandIntro 1.5-2.5s light, Home dashboard, MainTabs safe-area + Home FAB, Me profile with Module 2 Coming Soon labels. Preserved: Camera/Edit/Templates/Trending engines. Deps added: react-native-safe-area-context, expo-linear-gradient. tsc PASS. Device test + EAS Preview build pending owner verification. Modules 1/2 remain incomplete, Modules 4-13 not started.
