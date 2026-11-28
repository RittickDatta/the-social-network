# Friendship social platform

Read [START-HERE.md](START-HERE.md), [AGENTS.md](AGENTS.md), and [PROJECT-CONTEXT.md](PROJECT-CONTEXT.md) for repository guidance.

## Local setup

Use Node.js **24.16.0** and npm **12.2.0**. Select the Node version in `.node-version` with a version manager such as fnm. If your selected Node installation ships with a different npm version, run `npm install --global npm@12.2.0` within that installation. Check both versions before installing from the repository root.

```text
node --version
npm --version
npm ci
```

If PowerShell blocks the npm script launcher, use `npm.cmd` in place of `npm`.

On Windows, run the root tasks through npm so Turbo uses the same npm installation for workspace tasks. This requires no manual PATH adjustment.

## Development and verification

```text
npm run lint
npm run typecheck
npm run build
npm run dev
```

`npm run dev` starts both applications. Open [the web app](http://127.0.0.1:5173/) and look for the **The Social Network** heading. [The API liveness endpoint](http://127.0.0.1:3000/health/live) returns HTTP 200 and `{"status":"ok"}` without external services.

Run `npm run typecheck --workspace @social-network/web` or `npm run build --workspace @social-network/api` to target one workspace. To verify the compiled API, stop the dev servers, run `npm run start --workspace @social-network/api`, and request the same liveness URL.

Running `npm run build` twice with unchanged inputs should report two local cache hits on the second run. GitHub Actions verifies the exact toolchain and `npm ci` on Windows and Linux. The full CI and test harness is planned for INFRA-003.

Vite build inputs include the web workspace's `.env` and `.env.*` files and the `VITE_*` and `NODE_ENV` process variables. Use only public values in `VITE_*` variables because Vite can embed them in the browser bundle.
