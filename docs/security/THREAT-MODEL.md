# Threat model
Assets: contacts, credentials, sessions, profile, location, messages, photos, tags, admin privileges. Boundaries browser/API, API/database/Redis, worker/R2/providers, admin. Threats and controls:
- Account takeover/enumeration: Argon2id, verification, generic errors, rate limits, CSRF, session rotation/revocation, risk step-up, SMS spend caps.
- IDOR/stalking: resource ownership, friendship, visibility, blocks, approximate location, no contact lookup, negative authorization tests.
- Media abuse: scoped upload intents, byte/pixel limits, magic-byte/decode validation, isolated processing, metadata stripping, moderation/reporting, private delivery, orphan cleanup; no SVG or executable uploads.
- Tag harassment: eligible friends, consent/removal, limits, no audience expansion; no precise automatic location.
- Reminder spam: durable dedupe, opt-out and completion recheck, no SMS.
- Race/replay: DB constraints, transactions, idempotency, webhook signatures, retry bounds.
- Admin misuse/data leakage: RBAC, audit, redacted logs, least privilege, backups, retention, export/deletion. Payment cannot bypass safety; no financial data in social profiles.
Review threat model per story, test abuse paths and document residual risks before release.
