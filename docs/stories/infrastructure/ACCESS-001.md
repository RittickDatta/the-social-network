# ACCESS-001 — Central platform access policy
Status: Draft; owner approval required. Priority P0 foundation, no billing implementation.

## Story
As a maintainer I want one server-side access policy so future membership payments do not require rewriting social modules.

## Dependencies
AUTH-002, AUTH-003, AUTH-005; coordinate with profile onboarding and authorization. Define interface early; implement when account verification/session state is available.

## Acceptance criteria
- [ ] Given an eligible active account with both contacts verified, social platform access is allowed without payment.
- [ ] Given missing verification, invalid session or suspended account, protected social access is denied with safe reason; no bypass through alternate routes.
- [ ] Given allowed platform access, resource authorization still independently denies blocks, unauthorized relationships or private resources.
- [ ] Given a future simulated payment denial, account recovery, support, safety reporting and privacy/deletion remain accessible subject to their own controls.
- [ ] All social endpoints use the same policy boundary; new social endpoints must use it. Add integration tests as modules arrive.
- [ ] No payment SDK, checkout, subscriptions, billing tables or actual payment requirement introduced.
- [ ] Document interface, safe API errors and test evidence; independent security review.

## References
AGENTS.md; docs/architecture/ENTITLEMENT-ARCHITECTURE.md; ADR-013-PAYMENT-READINESS.md; docs/security/AUTHENTICATION.md.

## Completion / handoff
Not started. Record branch, PR, tests, blockers and next action.
