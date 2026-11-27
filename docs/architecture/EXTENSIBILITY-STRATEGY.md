# Extensibility strategy
Design for extension; implement current requirements. Preserve modular monolith, shared engines and strict resource authorization. Avoid speculative abstractions, empty modules and premature microservices.

## Boundaries
| Future capability | Preparation now |
|---|---|
| Payments and premium access | Central server-side platform access policy; separate authentication, authorization and billing |
| Native clients | Versioned REST contracts, no browser-only business rules |
| Realtime messaging | Shared messaging service, durable events where needed |
| Push notifications | Notification service boundary |
| Voice/video | Independent future communication module |
| New social features | Reusable services and explicit security review; no speculative mode abstractions |
| Internationalization | Translation-ready UI, UTC, locale-aware formatting |
| Recommendations/search | Discovery service boundary |
| Provider changes | Narrow adapters for SMS, email, media; billing adapter when needed |
| Business accounts/ads | Separate future ownership and advertising domains |
| Experiments | Server-controlled feature flags when needed; flags never bypass authorization |

## Maintainability rules
Explicit module public interfaces; no circular dependencies or direct cross-module persistence writes. Keep provider SDKs behind integration boundaries. Shared packages only for genuine reuse. Prefer additive API changes, expand/migrate/contract database changes, documented rollback and compatibility tests. Record consequential decisions in ADRs. Avoid hardcoded regional assumptions. Keep secrets and provider identifiers out of public contracts. Review dependency additions and test module boundaries. Do not build future features without approval.
