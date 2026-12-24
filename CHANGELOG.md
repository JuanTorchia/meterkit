# Changelog

## [Unreleased]

## [0.3.4] - 2026-12-24

- Patch Hono to 4.13.27 and force Vite 7.3.8 across the workspace to resolve
  GHSA-fchq-xxfc-3c5m and the critical GHSA-p4f5-76q4-ffq7 advisory.
- Refresh supported development and production dependencies while preserving
  the validated `@x402/*` 2.33 cohort across packages and generated templates.
- Update setup-node, pnpm setup and every CodeQL step together so CI uses
  consistent action versions.

## [0.3.3] - 2026-12-05

- Restore one aligned release candidate for all five public packages after
  `create-meterkit@0.3.2` generated pnpm projects that could not run esbuild's
  required install script.
- Allow esbuild builds in generated pnpm Express, Hono and MCP projects through
  a narrowly scoped `allowBuilds` policy (PR #151, merge `d65e808`).

## [0.3.2] - 2026-12-05

- Restore one aligned release candidate for all five public packages after
  `create-meterkit@0.3.1` was published alone during a partial staging run.
- Carry the 0.3.1 Next.js, Hono, `@hono/node-server`, `cross-spawn` and `ws`
  security updates forward without additional runtime changes.

## [0.3.1] - 2026-12-05

- Publication was incomplete: only `create-meterkit@0.3.1` reached npm; the
  four `@usemeterkit/*` packages remained at 0.3.0.
- Upgrade generated Next.js applications to 16.4.5.
- Upgrade generated Hono applications to Hono 4.13.16 and `@hono/node-server` 2.1.6.
- Pin patched transitive `cross-spawn` and `ws` releases in the production graph.

## [0.3.0] - 2026-08-17

- Add the public `@usemeterkit/cli` check, verify, doctor and bounded devnet pay flow.
- Add a standalone PostgreSQL replay store with idempotent migrations and restart-safe generated mode.
- Make the initializer executable without prompts, load generated env files, install with the selected manager and print exact next steps.
- Separate synthetic release verification, external beta evidence and optional commercial setup claims.
- Add exact registry, recovery and supported-platform release gates.

- Coordinate x402 2.22.0 across SDK, examples, templates and compatibility fixtures.
- Align Next.js 16.3.1 / React 19.2.8 and apply isolated gateway/tooling patch updates.
- Keep CodeQL init and analyze on the same immutable 4.37.7 commit.
- Add dependency inventory, cohort-aware remediation and server evidence tooling.

## [0.2.0] - 2026-08-11

- Add canonical `protect()` middleware, versioned public receipts and sanitized lifecycle events.
- Add maintained Next.js App Router and clean-package activation examples.
- Add generic bounded payment policies and removable Webacy Solana payer-risk adapter.
- Add consented pilot activation evidence, compatibility reporting and exact-commit AAA evidence tooling.

All notable MeterKit changes will be documented here.

The project uses [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
will follow semantic versioning after `1.0.0`.

### Added

- Open-source contribution, governance, support and security policies.
- Structured bug, feature, documentation and external-pilot issue forms.
- Pull request checklist and ownership rules.
- Tenant-scoped product identity with internal UUIDs and owner/slug routes.
- Standalone Express SDK quickstart and OIDC trusted-publishing workflow.
- Automated pull-request title policy and isolated major dependency upgrades.

### Changed

- Core GitHub Actions upgraded to v7 while retaining immutable SHA pins.
- Public demo language now distinguishes internal devnet evidence from external use.

### Fixed

- Complete canonical Apache-2.0 license text for repository and package detection.
- WCAG contrast, region semantics and keyboard access in public product pages.

## [0.1.0] - 2026-08-10

Initial public Core and SDK registry baseline with:

- non-custodial x402 USDC middleware for Solana;
- PostgreSQL receipts, idempotency and replay protection;
- Next.js provider dashboard and example paying client;
- paid Solana Project Scout MCP tool;
- bounded allowances, subscriptions and wallet-controlled revocation;
- reproducible CI, CodeQL, SBOM and container scanning.

Core and SDK `0.1.0` are published. They remain an immutable historical
baseline; the repository does not claim provenance for those artifacts.
