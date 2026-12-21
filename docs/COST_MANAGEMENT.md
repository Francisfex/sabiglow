# SabiGlow — COST_MANAGEMENT

## Status
- MODULE 1: Policy defined. NO paid service activated. NO AI enabled yet.
- Rule: No paid subscription without founder explicit approval. No unlimited AI. Monitor usage, upgrade only when actual usage justifies.

## Free-First Policy (Locked)
- Approved for Module 1:
    - GitHub Free
    - Expo EAS Free (15 Android + 15 iOS builds/month, 1000 OTA MAUs)
    - Cloudflare Pages Free (Free subdomain, NO domain purchase in Module 1)
    - Supabase Free
    - Cloudflare R2 free allowance (when public APK distribution required, Module 12)
    - Free dev tools
- DO NOT activate paid subs in Module 1.
- DO NOT enter payment details on founder's behalf.
- Free plans are NOT suitable forever — monitor usage, explain when limit becomes real problem.

## Verified Costs (Official Pricing, Dec 2026 — Re-verify at Implementation)

### Expo / EAS
- Free: $0 — 15 Android + 15 iOS builds/mo, 1000 OTA MAUs, low-priority, 45-min timeout.
- Starter: $19/mo + usage, $45 build credit, 3000 OTA MAUs.
- Production: $199/mo + usage, $225 build credit, 50000 OTA MAUs.
- Past credit: Android $1/$2, iOS $2/$4 per build. OTA past allowance $0.005/MAU on paid.
- Action: Stay on Free. Batch changes. Use OTA for JS-only changes to save builds.

### Cloudflare Pages (Landing)
- Free: $0, commercially permitted, global CDN. Verify in Module 1 preparation.

### Cloudflare R2 (APK Distribution)
- Standard: $0.015/GB-month (rising to $0.0185 for new subs from Jan 2027, existing keep $0.015 until 15 Mar 2027).
- Class A $4.50/million, Class B $0.36/million, Egress FREE.
- Free tier: 10GB + 1M Class A + 10M Class B / month.
- Example: APK 70MB, 1000 downloads = 70GB egress = $0 egress, ~1000 Class B reads = ~$0.00036 past free tier. Essentially free for launch.

### Supabase
- Free: $0 — verify exact limits in Module 2 from Dashboard (DB, storage, MAU, project pause). NOT unlimited. NOT production backups on Free.
- Pro: $25/mo (estimate, verify in Module 2). Includes daily backups, higher limits.
- Action: Stay on Free for beta (20-30 users). Upgrade only when Free limit hit + revenue justifies.

### Paystack (Per Transaction)
- Local: 1.5% + 100 NGN, 100 NGN waived under 2500 NGN, capped at 2000 NGN.
- Corrected: Weekly 500 NGN = 7.50 fee, 492.50 settlement. Monthly 1500 NGN = 22.50 fee, 1477.50 settlement. Yearly 12000 NGN = 280 fee, 11720 settlement.
- International cards: 3.9% + 100 NGN, Amex 4.5%.
- VAT on fees: NOT YET VERIFIED — verify in Module 10 from Paystack invoice / support.
- Domain: $10-$15/year (estimate, varies). DO NOT purchase in Module 1.

## AI Costs — ESTIMATES ONLY (Verify in Module 6 / 9)

### Fal AI Photo (Estimate, NOT Verified)
- $0.01 - $0.04 / image.
- DO NOT lock quotas until Module 6 verifies exact model + price.

### Fal AI Video (Estimate, NOT Verified)
- $0.05 - $0.20 / second. 30s = $1.50 - $6.00.
- AI Video DEFERRED pending cost validation. DO NOT enable until Module 9 proves economics.

### AI Cost Control Rules (Mandatory)
1. Basic filters, editing, templates, basic video editing run LOCALLY — free, no AI cost.
2. Do NOT send every photo to Fal AI. Only when user taps AI Enhance + consents.
3. Do NOT enable expensive AI automatically.
4. Verify model pricing BEFORE implementation (Module 6).
5. Calculate cost per successful AI operation.
6. Calculate max safe quota per subscription (see below, to be finalized in Module 6).
7. Enforce usage limits SERVER-SIDE (Edge Function), not in app.
8. Admin kill-switch: Disable AI for Free / all if cost >40% revenue in any week.
9. Record cost_estimate_usd BEFORE + cost_actual_usd AFTER every job in ai_jobs table.
10. For initial beta, expensive AI DISABLED until cost + economics verified. No unlimited AI.

### Illustrative Quota (NOT Locked — To Be Finalized in Module 6 After Cost Verification)
- Free: 1 photo/day, 0 video (illustrative only, not locked).
- Weekly: 5 photos/day (illustrative).
- Monthly: 10 photos/day + 2 videos/day (illustrative).
- Yearly: 15 photos/day + 3 videos/day (illustrative).
- DO NOT lock these into app code before Module 6 cost calculation is complete.

### Illustrative Revenue Scenario (With Assumptions Stated, NOT Guarantee)
- Example: 100 Monthly subs x 1500 NGN = 150,000 NGN gross.
- Paystack: 100 x 22.50 = 2,250 NGN fees. Net after Paystack: 147,750 NGN.
- AI: IF avg 5 photos/user/month at $0.02 = $0.10/user = $10 total = ~15,000 NGN (FX varies) = 132,750 NGN.
- Hosting: Free tiers $0 + domain ~1,500 NGN/mo amortized = ~131,250 NGN before your time.
- IF users abuse AI (10/day = 300/month): AI cost = 300 x $0.02 = $6/user = $600 total = ~900,000 NGN — YOU LOSE MONEY. This is why limits are mandatory.
- MRR vs One-time: Monthly subs = recurring. Yearly = one-time cash, NOT monthly recurring. Weekly = high churn, do NOT annualize without churn data. Report MRR separately.

## Monitoring (To Be Built in Module 11 Admin)
- Daily: AI jobs count, AI cost_actual_usd total, Paystack revenue, active users.
- Weekly: AI cost / revenue ratio. If >40%, alert admin, consider pausing AI for Free.
- Monthly: Supabase storage / DB usage vs Free limit, EAS builds used vs 15 limit, R2 storage vs 10GB free.

## Upgrade Triggers (When to Consider Paid)
- EAS: When 15 Android builds/month exceeded OR 1000 OTA MAUs exceeded OR queue waits block testing.
- Supabase: When DB/storage/MAU Free limit hit OR need daily backups for production.
- R2: When storage >10GB OR operations > free tier (unlikely for APKs alone).
- In all cases: Founder approves BEFORE upgrade. Provide: why necessary, free alternative, current price, what happens if we do NOT pay, can we postpone, is it essential now or only for production.

## Next
- Next doc: DEPLOYMENT.md (Step 10, one doc at a time).
