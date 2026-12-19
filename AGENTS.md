# AGENTS.md

## Agent skills

### Issue tracker

Issues live in GitHub Issues on `Black-Axis/dev-on-deck`, managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Branches and releases

- `dev` is the default branch and the integration branch. `main` is production only.
- Work happens on branches named `<type>/<short-name>` (for example `feat/button-stable`, `chore/repo-workflow`), cut from `dev`, and merged into `dev` through a pull request.
- `main` changes only through a release pull request from `dev`. The `source-branch` check rejects any other source.
- Neither branch accepts direct pushes, force-pushes or deletion. The rulesets are kept in `.github/rulesets/` and must match what is applied on GitHub.
- The release flow (Changesets, tag, GitHub release) is described in the release workflow once it exists.

## Environments

The Gallery is deployed on Vercel (project root `apps/gallery`, configured in `apps/gallery/vercel.json`).

- Production, from `main`: https://dev-on-deck-web.vercel.app
- Staging, from `dev`: https://dev-on-deck-staging.vercel.app (private: Vercel sign-in required)
- Every pull request gets a private preview deployment; its link appears in the pull request.

## Issues

Every issue gets the `v1.0.0` (or current) milestone, the assignee `krypton225`, an issue type (Task, Bug, Feature, Epic), and the organization issue fields Priority, Effort, Start date and Target date.

## Commands

Node 24 and pnpm (version pinned in `package.json`).

- `pnpm install`: install the workspace.
- `pnpm dev`: build the Tokens and run the Gallery locally.
- `pnpm check`: everything CI runs (lint, metadata validation, build, type check, Playwright + axe). Run it before opening a pull request.
- First run only: `pnpm exec playwright install chromium`.
