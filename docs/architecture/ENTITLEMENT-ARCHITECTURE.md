# Platform access and entitlements
Status: payment-readiness design; ACCESS-001 requires story approval. MVP remains free.

Authentication identifies an account; platform access determines eligibility for social capabilities; resource authorization independently enforces active profiles, relationship, geography, consent, blocks and safety. Billing later grants or revokes entitlements; it must not authenticate users or override safety.

## MVP implementation
One server-side policy in the existing authorization package or API service (choose after repo inspection). Typed capability PLATFORM_ACCESS and stable decision reasons such as EMAIL_NOT_VERIFIED, PHONE_NOT_VERIFIED, ACCOUNT_SUSPENDED, PAYMENT_REQUIRED, ENTITLEMENT_EXPIRED. Only applicable reasons are returned in MVP. Eligible verified active accounts receive free access via policy; no payment tables, checkout, provider SDK or persisted grants required. Deny by default on missing/invalid state. Enforce in every protected API and relevant background action, not merely UI or session claims. UI consumes safe access state. Avoid stale cached grants; evaluate current state or invalidate reliably.

Keep restricted account routes available independently of payment: login, recovery, contact verification, support, privacy/data export/deletion, safety reporting and future checkout/refund support. Apply their own authentication and safety controls. Payment cannot bypass verification, suspension, age or resource restrictions. Keep account lifecycle separate from payment state.

## Later extension
Introduce durable account-level PLATFORM_ACCESS grants with source (purchase, grandfather, exemption, trial), validity, status, audit and revocation. One activation fee covers the entire friendship platform. Future capabilities may be added only when approved. Billing publishes verified grant changes transactionally or via durable outbox; authorization reads internal entitlement state, never a provider API on each request. Handle duplicate and out-of-order events, expiry and revocation; reconcile with provider. Existing users may receive grandfather grants if approved. Define migration and rollback before enforcement. See billing architecture and open decisions.

## Tests
Unverified contacts denied; verified eligible users allowed without payment; suspended/blocked users cannot bypass safety; resource restrictions still apply; account-management routes accessible under their own rules; all social endpoints use same gate; simulated denied entitlement cannot be bypassed via alternate routes. No production billing behavior in MVP.
