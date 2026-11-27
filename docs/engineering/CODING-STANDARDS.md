# Standards
Strict TS, no unjustified any, typed Zod boundaries, consistent error mapping, parameterized queries, explicit authorization, transactional invariants. Small cohesive modules; reuse shared contracts/UI; no unrelated refactor. Review dependencies and licenses. Redact logs. Migrations immutable once applied; test on real database. Document public contracts and non-obvious decisions. No secrets in Git. Use feature branches and small PRs; human approves merge/deploy.

Keep access policy centralized, provider integrations isolated and module interfaces explicit. Prefer additive API/schema evolution; no speculative abstractions or billing implementation in MVP.
