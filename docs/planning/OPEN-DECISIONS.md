# Open decisions — owner approval required
Resolve each decision during refinement of the stories it affects, before implementation. Production hosting is deferred until relevant.

- Managed PostgreSQL remains open, with Neon preferred and Supabase an alternative. Other dependency versions and infrastructure budgets remain open as needed.
- Confirm routine email/password versus magic link and whether to retain email recovery. Decide session lifetimes, device-specific PIN versus WebAuthn/passkey sync semantics, unfamiliar-network and suspicious-device challenge factors and thresholds, throttles, Twilio India routing/registration, and email provider.
- Essential profile fields (display name, DOB, coarse location proposed), completion field weights/skip semantics, reminder timing/timezone and in-app delivery, age/legal/retention/support recycled numbers.
- Discovery/visibility defaults, radius bounds, location provider, distance bands, travel priority. Post audience default, reaction cardinality, caption/comment limits, hashtags, friend tag approval default, location granularity, max five photos/10 MB/1600px proposed, HEIC/alt text, moderation and retention.
- Unfriend/block history access, archive/search, privacy extras and passkeys sequencing; confirm deferrals. Billing one-time vs recurring, regional pricing, grandfathering, country proof, provider eligibility/minimums, refunds/disputes. No billing implementation now.
- Resolve the [security dependency gaps](PRODUCT-BACKLOG.md#security-dependency-gaps) before implementing affected stories, including when age and active-profile checks apply and what a restricted account can access.
- Actual velocity, measurable release criteria, export/deletion scope and verification, and operational capacity remain open. No external approvals assumed.

## Resolved

- INFRA-001 approved and implemented Node.js `24.16.0` LTS and npm `12.2.0` for local development and CI.
