# AUTH-001 — Registration
Status: Draft; owner approval required. Priority: P0.

## User story
As a platform user or maintainer, I need registration to work securely and reliably.

## Dependencies
INFRA-002, INFRA-003.

## Acceptance criteria
- [ ] Validate mandatory contacts/password.
- [ ] Normalize email and e.164.
- [ ] Argon2id.
- [ ] Db uniqueness including concurrent requests.
- [ ] Safe support response for conflict.
- [ ] Restricted account.
- [ ] No credentials in response/logs.

## Scope and references
Read AGENTS.md, relevant product/architecture/security docs and OPEN-DECISIONS.md. No unrelated features. Refine concrete Given/When/Then cases and approve plan before implementation.

## Completion / handoff
Branch, commit, PR, changed files, exact test results, remaining work, blockers and next action: not started.
