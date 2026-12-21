# SabiGlow — DATABASE_SCHEMA

## Status
- MODULE 1: Design only. NO tables created yet. NO Supabase project connected yet.
- To be implemented in MODULE 2.
- Database: Supabase PostgreSQL. RLS enabled on ALL tables.

## Principles
- No table is publicly writable.
- User reads/updates ONLY own rows (RLS).
- Service Role (Edge Functions only) writes for webhooks / AI jobs / admin.
- All user files in private Storage buckets. Signed URLs 60 min.
- Soft-delete for media (is_deleted) + hard delete on user request (Module 12).
- Every AI job logged. Every payment logged. Every admin action logged.

## Tables

### 1. profiles
- id UUID PK, FK to auth.users.id
- full_name TEXT, avatar_url TEXT, phone TEXT, country TEXT DEFAULT 'NG'
- is_admin BOOLEAN DEFAULT false (checked server-side only)
- created_at TIMESTAMPTZ, updated_at TIMESTAMPTZ
- RLS: User read/update own row. Admin read all. No public write.

### 2. subscriptions
- id UUID PK
- user_id UUID FK profiles.id
- plan TEXT: free / weekly / monthly / yearly
- status TEXT: active / cancelled / expired / past_due
- paystack_customer_code TEXT, paystack_subscription_code TEXT
- current_period_start TIMESTAMPTZ, current_period_end TIMESTAMPTZ
- created_at TIMESTAMPTZ, updated_at TIMESTAMPTZ
- RLS: User read own. Service Role writes via webhook/verify only.

### 3. payments
- id UUID PK
- user_id UUID FK profiles.id
- paystack_reference TEXT UNIQUE (idempotency — duplicate webhook cannot double-credit)
- amount_kobo INTEGER (e.g. 150000 = 1500 NGN)
- currency TEXT DEFAULT 'NGN'
- plan TEXT, status TEXT: pending / success / failed
- verified_at TIMESTAMPTZ, webhook_payload JSONB (sanitized, no secrets)
- created_at TIMESTAMPTZ
- RLS: User read own. Service Role writes.

### 4. media_assets
- id UUID PK
- user_id UUID FK profiles.id
- type TEXT: photo / video
- original_storage_path TEXT, processed_storage_path TEXT, thumbnail_path TEXT
- status TEXT: uploaded / processing / ready / failed
- width INTEGER, height INTEGER, file_size_bytes BIGINT, mime_type TEXT
- is_deleted BOOLEAN DEFAULT false
- created_at TIMESTAMPTZ
- RLS: User owns. Signed URLs only. No public bucket.
- Validation: Photo max 10MB, Video max 50MB (V1). Allowed: JPG, PNG, WEBP, MP4, MOV.

### 5. ai_jobs (COST CONTROL — Most Important Table)
- id UUID PK
- user_id UUID FK profiles.id
- media_asset_id UUID FK media_assets.id
- provider TEXT: fal / replicate (fal primary)
- model TEXT (e.g. fal-ai/clarity-upscaler — VERIFY exact ID in Module 6, do NOT hardcode now)
- job_type TEXT: photo_enhance / video_enhance
- status TEXT: queued / running / succeeded / failed
- provider_job_id TEXT
- idempotency_key TEXT UNIQUE (user + media + job_type + params_hash — prevents duplicate Fal calls)
- cost_estimate_usd NUMERIC, cost_actual_usd NUMERIC
- input_params JSONB, output_storage_path TEXT
- error_message TEXT (sanitized, no stack trace to user)
- retry_count INTEGER DEFAULT 0
- created_at TIMESTAMPTZ, completed_at TIMESTAMPTZ
- RLS: User read own. Service Role writes.
- Rule: Every AI call MUST create a row BEFORE calling provider. No row = no AI call.

### 6. usage_logs
- id UUID PK
- user_id UUID FK profiles.id
- action TEXT: filter_export / ai_photo / ai_video / template_export
- count INTEGER DEFAULT 1
- date DATE (YYYY-MM-DD, for daily quota)
- created_at TIMESTAMPTZ
- RLS: User read own. Service Role writes.
- Used for daily limits + analytics + quota enforcement.

### 7. user_presets (My Look — Save Filters)
- id UUID PK
- user_id UUID FK profiles.id
- name TEXT (e.g. My Soft Life)
- filter_json JSONB (brightness, contrast, saturation, smooth, warmth, clarity, etc.)
- is_default BOOLEAN DEFAULT false
- created_at TIMESTAMPTZ
- RLS: User owns.

### 8. templates
- id UUID PK
- slug TEXT UNIQUE, title TEXT, description TEXT
- category TEXT: tiktok_trending / soft_life / glow_up / photo_dump / etc.
- cover_image_url TEXT (public, template-assets bucket)
- template_json JSONB (slots, timing, text, effect, music_url, music_title)
- music_url TEXT, music_title TEXT (royalty-free only, NO ripped TikTok audio)
- is_premium BOOLEAN DEFAULT false, is_active BOOLEAN DEFAULT true
- sort_order INTEGER
- created_at TIMESTAMPTZ
- RLS: Public read for active templates. Admin writes.

### 9. trending_items
- id UUID PK
- title TEXT, template_id UUID FK templates.id (nullable)
- song_title TEXT, song_url TEXT (royalty-free / licensed only)
- rank INTEGER, week_start_date DATE, is_active BOOLEAN DEFAULT true
- created_at TIMESTAMPTZ
- RLS: Public read active. Admin writes. Manual curation — NO TikTok scraping.

### 10. app_versions
- id UUID PK
- version_name TEXT (e.g. 1.0.0), version_code INTEGER UNIQUE (must increase)
- apk_url TEXT (Cloudflare R2), apk_sha256 TEXT, apk_size_bytes BIGINT
- changelog TEXT, is_mandatory BOOLEAN DEFAULT false, is_active BOOLEAN DEFAULT true
- created_at TIMESTAMPTZ
- RLS: Public read active. Admin writes via secure process.
- Used by app to check for APK updates.

### 11. admin_audit_logs
- id UUID PK
- admin_user_id UUID FK profiles.id
- action TEXT, target_user_id UUID (nullable)
- details JSONB
- created_at TIMESTAMPTZ
- RLS: Admin read only. Service Role writes.

## Storage Buckets (Supabase Storage)
- originals — PRIVATE. User uploads.
- processed — PRIVATE. Enhanced / edited outputs.
- template-assets — PUBLIC READ. Template covers / music (no user data).
- avatars — PRIVATE, small, max 2MB.

## Indexes (To Be Created in Module 2)
- payments(paystack_reference) UNIQUE
- ai_jobs(idempotency_key) UNIQUE
- ai_jobs(user_id, status)
- usage_logs(user_id, date, action)
- media_assets(user_id, is_deleted)
- app_versions(version_code)

## What Is NOT Decided Yet (Verify in Module 2)
- Exact Supabase Free limits (DB size, storage, MAU) — verify from Supabase Dashboard.
- Exact Fal model IDs + pricing — verify in Module 6.
- Exact Paystack plan codes — create in Paystack Dashboard in Module 10.

## Next
- Next doc: API_INTEGRATIONS.md (Step 6, one doc at a time).
