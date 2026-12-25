# CI quality gates

What keeps broken or unreviewed code out of `main`, and why. The workflow is `.github/workflows/merge-check.yml`; the branch protection lives in the repository settings, not in code.

## The `merge-check` workflow

It runs on every pull request targeting `main` (opened, reopened, new push, ready for review) and executes, in order: install, tests, lint, build. Any failing step fails the job.

| Decision | Why |
| --- | --- |
| `npm ci` instead of `npm install` | Installs exactly what `package-lock.json` says and fails if it and `package.json` disagree. `npm install` can rewrite the lock and hide the drift. |
| `npx vitest run` instead of `npm test` | `npm test` is `vitest`, which only exits on its own because GitHub sets `CI=true`. `vitest run` runs once and exits regardless of the environment. |
| No `edited` trigger | Editing the PR title or body (for example adding evidence) re-ran the whole pipeline for nothing. |
| `branches: ["main"]` | The gate protects `main`; PRs into other branches do not need it. |
| No `paths` filter | A required check that is skipped stays "pending" forever and blocks merging. |
| `permissions: contents: read` | The job only reads the code, so its token gets no write access (least privilege). |
| `concurrency` with `cancel-in-progress` | A new push to a PR cancels the run still in progress for that PR; only the latest commit matters. |
| `timeout-minutes: 10` | A hung step cannot burn runner time for hours. |
| Removed the `The job has failed` step | A failed step already marks the job red and blocks the merge. The step only echoed a message and its `exit` returned 0. |

## Branch protection on `main`

State applied in GitHub (Settings → Branches → classic branch protection):

- Require a pull request before merging, 0 required approvals (the repository has a single maintainer, so requiring approvals would block every merge).
- Require status check `merge-check` to pass.
- Require branches to be up to date before merging (`strict`): a PR is tested against the latest `main` before it can merge. Two PRs that are green on their own can still break `main` together (for example one renames a function the other uses); this catches it. The cost is one click on "Update branch" and a new CI run.
- Do not allow bypassing the rules: this includes administrators, so the owner cannot merge a red PR either.
- Force pushes and branch deletion are disallowed.

Merges are squash-only and merged branches are deleted automatically (already configured).

## Emergency exit

If a fix truly cannot wait for CI, untick "Do not allow bypassing the settings" in the protection rule, merge, and turn it back on. It is deliberately a manual, visible step.
