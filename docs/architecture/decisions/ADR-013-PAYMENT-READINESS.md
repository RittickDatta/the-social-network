# ADR-013 — Payment readiness
Status: Accepted direction (owner requested payment-ready extensibility); implementation details and future commercial policy pending approval.

Context: nominal country-specific access fee may be introduced after free MVP. Avoid rewriting social modules or coupling authentication to payment.

Decision: centralize platform access policy; preserve independent resource authorization; future billing module grants account-level entitlements. No actual payment processing, subscription, checkout or payment SDK in MVP. Implement minimal ACCESS-001 foundation only. Keep account recovery, support, safety and privacy routes outside payment gate.

Consequences: small initial engineering cost; later billing can evolve independently. Provider selection, pricing, existing-user treatment and launch timing remain open. No speculative billing schema now. See ENTITLEMENT-ARCHITECTURE.md and docs/billing/.
