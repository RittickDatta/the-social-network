# Future billing architecture (not MVP)
Future modules: billing, payments, pricing; subscriptions only if approved. Web membership/checkout UI later. Billing owns orders, payment attempts, refunds, disputes and reconciliation; entitlement service owns access grants. Social modules depend only on access policy. No empty modules or tables now.

## Checkout lifecycle
Verified account with restricted session -> server determines billing country and active price -> creates immutable order snapshot (currency, minor units, tax, price version) and idempotent checkout -> hosted provider UI -> pending until server verifies provider status and signed webhook -> atomic payment/grant update or durable outbox -> access available. Never grant based on browser redirect. Validate merchant, order, amount, currency and captured status; deduplicate provider event IDs, handle retries/out-of-order events, reconcile pending payments. Avoid duplicate charges with idempotency and unique constraints. Define refund/dispute grant revocation and grace policy before rollout; retain access to support/privacy/recovery. No card number, CVV or UPI PIN storage.

## Logical future schema
products, prices (country/currency/version/effective dates), billing_customers (account/provider references), orders (immutable price snapshot), payments (provider IDs/status), refunds, payment_disputes, payment_webhook_events (unique provider/event ID), billing_audit_logs, entitlements, user_entitlements (source/validity/revocation), subscriptions only if needed. Store integer minor units with currency exponent, not floats. Restrict financial access, redact logs, retain only legally necessary data. Billing names/addresses never copied to public profiles. No user government ID requirement introduced by this design; merchant KYC separate.

## Rollout
Server-side policy FREE / NEW_USERS / SELECTED_COUNTRIES / ALL, audited changes with RBAC and explicit grandfather policy. Default FREE; preview affected cohorts, dry run, test rollback, avoid accidental lockout. Existing grants and payment history survive disabling enforcement. Admin pricing updates versioned and audited. Reconcile and alert on webhook failures, mismatched amounts and grant inconsistencies. Provider outage must not revoke valid grants; new payments remain pending until verified.

## Acceptance gates for future implementation
Sandbox and live low-value test, signature/replay tests, concurrent duplicate checkout, refund/dispute and out-of-order events, provider outage, country/price tampering, privacy isolation, rollback, financial reconciliation, tax/consumer review and provider approval. No production rollout without owner approval.
