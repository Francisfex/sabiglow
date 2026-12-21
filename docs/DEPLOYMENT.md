# SabiGlow — DEPLOYMENT

## Status
- MODULE 1: Preparation only. NO production deploy yet. NO domain purchased. NO paid service.
- Landing: Free Cloudflare Pages subdomain in Module 1. NO domain.
- APK: EAS Build for testing only. R2 public distribution only in Module 12.

## Development Environment
- Founder device: Android phone + Termux + GitHub + AI assistance.
- NO Windows / Mac / Linux desktop assumed.
- Prefer cloud builds. DO NOT require full Android Studio on phone.
- All commands must be Termux-compatible or have clearly explained cloud alternative.

## Repository — GitHub Free
- Repo: Private, monorepo. Structure: apps/mobile, apps/landing, apps/admin, supabase, docs.
- .gitignore MUST include: node_modules/, .env, .env.local, .env*.local, *.keystore, *.jks, .expo/, dist/, build/.
- NEVER commit: Service Role key, Fal key, Paystack secret, keystore, passwords.
- Workflow: Edit in Termux → git add → git commit → git push → Cloud build (EAS / Pages) builds from GitHub.
- Backup: GitHub is backup. Before major change, commit working code with clear message.

## Mobile App Deployment — EAS Build (Free)
- Build type: Development Build for testing (NOT Expo Go, NOT production APK yet).
- Command pattern (to be executed in Module 1 mobile setup step, NOT now): eas build --profile development --platform android
- Production APK (Module 12): eas build --profile production --platform android (signed APK/AAB).
- Free limit: 15 Android + 15 iOS builds/month. Batch changes. Use EAS Update for JS-only changes to save builds.
- Signing: EAS-managed keystore + secure offline backup. NEVER in GitHub.
- App ID: com.sabiglow.app (proposed, lock in mobile setup). Never change.
- versionCode: Must increase every release. versionName: user-visible (1.0.0).

## EAS Update (OTA) — JS/Asset Only
- Use for: JS/TS, styles, images, template JSON, text, bug fixes with no native change.
- CANNOT update: Native lib, permission, SDK, app.json native config.
- Runtime version must match. Wrong runtime = update NOT applied (safety).
- Free limit: 1000 OTA MAUs. Monitor in COST_MANAGEMENT.md.

## Landing Deployment — Cloudflare Pages (Free)
- Framework: Astro. Static site.
- Deploy: Push to GitHub → Cloudflare Pages auto-builds from repo (apps/landing).
- Domain: Free Pages subdomain in Module 1 (e.g. sabiglow.pages.dev — exact subdomain assigned by Cloudflare, verify at setup).
- NO custom domain purchase in Module 1. Branded domain later, near public launch (Module 12), only with founder approval.
- Landing must be lightweight (<1MB initial), mobile-first, fast on 3G.

## APK Public Distribution — Cloudflare R2 (When Required, Module 12)
- Bucket: Private upload, public read via R2 public URL / custom domain (to be decided in Module 12).
- Each release = new object: sabiglow-v1.0.0.apk, sabiglow-v1.0.1.apk, etc. NEVER overwrite same version.
- Files per release:
    - APK file
    - version.json (version_name, version_code, apk_url, sha256, size, changelog, is_mandatory)
    - changelog.md
- Integrity: SHA-256 published on landing + version.json + app_versions table.
- User verify: sha256sum sabiglow.apk in Termux / Android, compare to published hash.
- Install: Download → Allow Unknown Sources for browser → Tap APK → Install → Open. Requires user confirmation. Cannot silently auto-install.
- Update: App calls /app-version on launch. If latest version_code > installed, show Update dialog → Download new APK → Install.

## Backend Deployment — Supabase
- Project: Create in Module 1 preparation (Free). NO tables yet in Module 1.
- Migrations: In supabase/migrations/ (SQL files, versioned in GitHub). Apply via Supabase Dashboard / CLI in Module 2.
- Edge Functions: In supabase/functions/ (Deno). Deploy via Supabase CLI / Dashboard in Module 2+.
- Secrets: Set in Supabase Dashboard → Edge Functions → Secrets. NEVER in code / GitHub.
- Backups: Free plan has NO production backups. Manual export schema + critical data weekly in beta. Pro (daily backups) only when production + revenue justifies (founder approval).

## Admin Dashboard Deployment
- Framework: Limited Next.js / web app (to be locked in Module 11).
- Hosting: To be decided in Module 11 (Vercel Pro OR Cloudflare, NOT Vercel Hobby for commercial).
- Access: Private, login + is_admin check server-side. NOT public.

## Release Checklist (Module 12)
- [ ] versionCode increased, versionName updated, changelog written.
- [ ] EAS Build succeeded, APK signed with same keystore + same App ID.
- [ ] APK uploaded to R2, SHA-256 calculated, version.json updated.
- [ ] app_versions table updated.
- [ ] Landing page shows new version + changelog + SHA-256.
- [ ] Install test on low-end device passed, data preserved on update.
- [ ] Privacy Policy + Terms live on landing.
- [ ] PROJECT_STATUS.md updated, GitHub pushed.

## Rollback
- If new APK broken: Keep old APK in R2, revert version.json / app_versions is_active to old version, notify users, fix, release new version_code (never reuse old version_code).
- If OTA broken: Rollback via EAS Update dashboard to previous update.

## Next
- Next doc: DECISIONS.md (Step 11, LAST doc, one at a time).
