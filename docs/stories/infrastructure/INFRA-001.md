# INFRA-001 — Monorepo setup
Status: Completed and verified. Priority: P0.

## User story
As a platform user or maintainer, I need monorepo setup to work securely and reliably.

## Dependencies
Repository audit complete. Owner approved the implementation plan.

## Acceptance criteria
- [x] Given a local checkout or CI job, when the toolchain versions are checked, Node.js reports `v24.16.0` LTS and npm reports `12.2.0`.
- [x] Given a clean checkout, when GitHub Actions verifies the exact toolchain and runs `npm ci` from the root, installation succeeds from the single root `package-lock.json`. The repository contains no competing lockfiles.
- [x] Given the workspaces are installed, when a maintainer runs `npm run lint`, `npm run typecheck`, `npm run build`, or `npm run dev` from the root, Turborepo runs the corresponding tasks for both applications. The scripts work on Windows and Linux with standard npm shells. Cacheable tasks use the local cache, development tasks are uncached, and remote caching is disabled.
- [x] Given the two application workspaces, when lint and typecheck run, both applications consume shared ESLint and strict TypeScript configuration.
- [x] Given the minimal React/Vite and Express skeletons are running, when a maintainer opens the web app and calls the API liveness endpoint, the page renders and the API returns HTTP 200 without external services. The Express skeleton provides the entry point for one modular monolith API.
- [x] Keep dependencies and shared configuration limited to the skeletons and approved tooling. Defer the full CI and test harness to INFRA-003, PostgreSQL/PostGIS, Redis and migrations to INFRA-002, and the separate worker until a story requires it. Keep production hosting, speculative shared packages and unrelated functionality outside this story.

## Scope and references
See [ADR-001](../../architecture/decisions/ADR-001.md), [ADR-002](../../architecture/decisions/ADR-002.md), [INFRA-002](INFRA-002.md), and [INFRA-003](INFRA-003.md). Obtain owner approval of the implementation plan before creating a feature branch or implementing the story.

## Completion / handoff
- Implementation branch `feature/infra-001-monorepo-setup`. [PR #1](https://github.com/RittickDatta/the-social-network/pull/1) was squash-merged into `main` on 2026-11-28 as `92a883c844a68bb05095f3af24b82d0e5229a29a`.
- Implementation files include the root workspace manifest and lockfile, `.node-version`, shared TypeScript and ESLint configuration, `turbo.json`, `scripts/run-turbo.cjs`, the React/Vite and Express workspaces, the install workflow, and README setup and smoke checks.

### Local verification and independent review
- Windows `node --version` and `npm.cmd --version` returned `v24.16.0` and `12.2.0`. `npm.cmd install --no-fund` and `npm.cmd ci` each installed 193 packages and reported zero vulnerabilities. The lockfile SHA-256 was unchanged by `npm ci`, and it is the only project lockfile.
- After prioritizing the npm 12 global prefix on the session PATH, `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build` passed for both workspaces. The repeated build had two local cache hits and Turbo reported remote caching disabled. `npm.cmd run typecheck --workspace @social-network/web` and `npm.cmd run build --workspace @social-network/api` passed.
- `npm.cmd run dev` started both apps and reported cache bypass for both tasks. Chrome showed the **The Social Network** heading, and the web URL returned HTTP 200. The development API and compiled API (`npm.cmd run start --workspace @social-network/api`) both returned HTTP 200 and `{"status":"ok"}` at `/health/live`.
- Review follow-up reproduced `EBADDEVENGINES` using `npm.cmd exec --offline -- turbo run lint --cache=local:w` on the original Windows PATH. Turbo resolved bundled npm 11.13.0 despite the parent reporting 12.2.0. The root task runner now prioritizes the launching npm's shim only for Turbo's Windows process tree. On the original PATH, a fresh-cache lint and the normal root scripts passed. Running bundled npm 11.13.0 directly still failed with `EBADDEVENGINES`.
- The original web build returned a cache hit with a stale synthetic value after editing ignored `.env.production.local`. After explicitly adding environment files, `VITE_*`, and `NODE_ENV` to the web build task, five `npm.cmd run build` runs produced web cache results of miss, hit, miss after changing the file, miss after changing the process variable, then hit. The bundle contained the expected values at each step. The synthetic files and cache artifacts were removed and the normal bundle rebuilt.
- A running Vite process held the native binary open during `npm.cmd ci` in the working checkout. The clean isolated Windows copy passed `npm.cmd ci` with the lockfile SHA-256 unchanged, lint, typecheck, two builds with two cache hits on the second, and the targeted web typecheck and API build. `npm.cmd install --no-fund` restored the working checkout's dependencies without changing the lockfile or stopping the running process. npm reported cleanup warnings for in-use native binaries.
- In the isolated copy, `npm.cmd run dev` started both apps on alternate loopback ports. Chrome rendered the heading, and HTTP checks returned 200 for the page and liveness endpoint. The API response exactly matched the corrected README JSON. Chrome opened DevTools, but the inspection surface did not expose console messages.
- Independent re-review confirmed the npm resolution, cache invalidation, and README fixes and identified a wrapper shutdown regression. With Node.js 24.16.0 and npm 12.2.0 under Ubuntu WSL, `npm run dev` returned 143 after SIGTERM to the wrapper PID, but both isolated ports remained reachable. The wrapper now forwards the first SIGTERM or SIGHUP to Turbo on POSIX and waits for its exit. Terminal SIGINT and Windows Ctrl+C continue through Turbo's existing handling.
- In the isolated Ubuntu copy, SIGTERM to the wrapper returned 143 and SIGHUP returned 129. Both ports were already closed when npm returned. A process-group SIGINT terminated npm by signal 2 and closed both ports. In a dedicated Windows console, both dev endpoints returned HTTP 200 before a Ctrl+C event, which shut down both listeners. The Windows command host displayed its usual batch termination prompt and exited 1.
- On Windows and Ubuntu WSL, `npm ci`, root lint, typecheck, and build passed using the pinned versions. The second build reported two local cache hits on each platform. `npm run lint -- --filter=@social-network/web` selected only the web workspace. An invalid Turbo argument propagated exit 1. `node --check scripts/run-turbo.cjs` and `git diff --check` passed.

### Final review and human verification

- Independent review and re-review are complete. The findings on Windows npm resolution, Vite cache invalidation, README JSON, and Turbo wrapper shutdown were resolved before merge.
- The owner confirmed the exact Node.js and npm versions, passing lint, typecheck and build, startup of both development servers, frontend rendering, API liveness, and server shutdown. The earlier automated browser inspection could verify rendering but could not read DevTools console messages.

### Hosted CI

- Both `install (ubuntu-latest)` and `install (windows-latest)` passed. Each checked Node.js `24.16.0` and npm `12.2.0`, ran `npm ci`, and confirmed that `package-lock.json` was unchanged. [GitHub Actions run 46125994883](https://github.com/RittickDatta/the-social-network/actions/runs/46125994883)

### Deferred work and next action

- No open INFRA-001 blockers. Staging smoke was inapplicable because hosting is deferred. INFRA-003 owns the full CI and automated unit, integration, and end-to-end test harness. The background worker and remote caching remain deferred.
- Next is INFRA-002 refinement for local PostGIS and Redis, environment validation, migrations, and health checks, subject to owner approval.
