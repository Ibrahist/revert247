# Reproducible Build Instructions

These instructions describe how to reproduce the exact Chrome, Brave, Edge, and Firefox Revert247 extension packages from source (including for Firefox Add-ons / AMO source-code review).

## Build Environment

- **Operating System:** Linux (`ubuntu-latest`), macOS, or Windows
- **Node.js:** `v22.x` (LTS)
- **Package Manager:** `pnpm@12.15.0` (via Corepack or `pnpm/action-setup`)

## Steps to Reproduce

1. Unpack the source archive (`revert247-source-v<version>.zip`) or check out the release tag:

```bash
git clone https://github.com/Ibrahist/Revert247.git
cd Revert247
git checkout v1.0.0
```

2. Install exact locked dependencies:

```bash
pnpm install --frozen-lockfile
```

3. Run verification checks:

```bash
pnpm lint
pnpm format:check
pnpm typecheck
pnpm validate:fingerprints
pnpm test:coverage
```

4. Generate browser extension bundles and deterministic `.zip` archives:

```bash
pnpm --filter @revert247/extension exec node scripts/build-extension.mjs --all --zip
pnpm check:manifest
pnpm check:budget
pnpm check:privacy
```

5. Resulting artifacts:
   - `dist/chrome/` & `dist/zips/revert247-chrome-v1.0.0.zip`
   - `dist/edge/` & `dist/zips/revert247-edge-v1.0.0.zip`
   - `dist/firefox/` & `dist/zips/revert247-firefox-v1.0.0.zip`
