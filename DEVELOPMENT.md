# 🛠️ Development Guide

## 🧰 Setup

Install Git and Bun 1.5.0. From the repository root:

```sh
bun install --frozen-lockfile
bun run setup-hooks
```

The second command sets the local Git `core.hooksPath` to `.githooks`,
replacing any previously configured local hooks path. Run it once per clone.
The hook checks the working tree, not just staged files, and can be bypassed
with Git's `--no-verify`. CI provides a separate check.

Dependency lifecycle scripts are disabled by `trustedDependencies: []` in
`package.json` and `install.ignoreScripts` in `bunfig.toml`. Do not override
that protection; run project scripts explicitly. Use Bun to manage dependencies
and commit the updated `bun.lock`.

## ✅ Checks

| Command                    | Purpose                                                             |
| :------------------------- | :------------------------------------------------------------------ |
| `bun run lint`             | Check formatting, code, project configuration and TypeScript types. |
| `bun run lint:format`      | Check supported files with the Bun formatter.                       |
| `bun run lint:code`        | Check JavaScript and TypeScript with the Bun built-in linter.       |
| `bun run validate:project` | Validate the root `project.yaml`.                                   |
| `bun run lint:types`       | Type-check TypeScript files included by `tsconfig.json`.            |
| `bun run format`           | Apply the Bun formatter to supported files.                         |
| `bun run setup-hooks`      | Install the local pre-commit hook configuration.                    |
| `bun run test`             | Run focused tests with Bun's test runner.                           |
| `bun run test:coverage`    | Run focused tests with the 100% coverage gate.                      |

Run `bun run lint` and `bun run test:coverage` before submitting changes; CI
enforces 100% line and function coverage for owned behavioural code. `bun run
test` runs the same suite without the coverage gate. The hook runs
`bun run lint`. CI runs both on pushes to `main` and version tags, pull
requests targeting `main`, manual dispatches and reusable workflow calls. CI
also runs the shared Panini spelling action at a pinned release tag. A branch
protection rule or ruleset must separately require the `lint` check to block
merges.

## 🗂️ Project Configuration

`project.yaml` at the repository root is the tool-agnostic repository metadata
contract. It is deliberately outside `.specify/`, which remains Spec Kit-only
integration state.

```yaml
schema-version: 1
ticket-key: CHANGE-ME
process-profile: seed
```

- `schema-version` must be `1`.
- `ticket-key` is two to six uppercase ASCII letters or digits, starts with a
  letter and contains no hyphen. Replace `CHANGE-ME` before creating the first
  ticket; ticket-aware tooling rejects the placeholder.
- `process-profile` is `seed`, `active` or `delivery`. New repositories start
  at `seed`; see [PROFILES.md](./PROFILES.md) for the profile rules and
  [REPOSITORIES.md](./REPOSITORIES.md) for the repository catalogue.

Run `bun run validate:project` to validate the schema. The CLI also supports a
file argument and `--require-ticket-key`, which rejects the placeholder. The
validation implementation lives in `scripts/project-config.mts` and is covered
by tests.

## 🧭 Spec-Driven Work

For substantial features, create a specification with `/speckit-specify`,
review it, and proceed through `/speckit-plan`, `/speckit-tasks`, and
`/speckit-implement`. The bundled workflow also has review gates for the
specification and plan. Use `/speckit-constitution` to fill the project-specific
placeholders in the shared constitution core and ratify the result before leaving
the seed profile.

Every geo-gaussian constitution keeps the same core sections: Safety First,
Testable Seams, Evidence Over Assertion, Deterministic and Reversible Design,
Technology and Platform Constraints, DRY, KISS, YAGNI, and Governance and
Amendment Rules. Each repository adds concrete obligations for its protected
systems, seams, evidence, recovery paths, platform matrix and sharing boundaries.
Keep generic process, workflow, style and quality-check procedures in
`AGENTS.md`, `CONTRIBUTING.md`, this guide, `project.yaml` profiles and
capability modules rather than copying them into the constitution.

The `.specify` directory contains the Spec Kit integration, templates, scripts
and workflow; `.github/skills` contains the corresponding skills. The managed
scripts, templates, Spec Kit workflow and skills are excluded from formatting
checks. Preserve required managed filenames, including `workflow.yml`.
Feature specifications normally live under `specs/` once created.

Portable platform process skills live under `skills/<skill-name>/SKILL.md`
with provenance metadata and follow the shared module skill contract. Consumer
repositories install copies under `.agents/skills/sdd-template-<skill-name>/`;
those copies remain module-owned and are not edited as project skills.

The managed task template, `/speckit-tasks`, and `/speckit-implement` have a
local testing adaptation: they call for focused tests for new or changed
executable behaviour and relevant failure cases, without requiring tests for
documentation-only changes or mandating test-first development unless the
constitution or user requires it. Check and reapply this adaptation when
updating Spec Kit assets.

## 🧩 Module Workflows

### 🔤 Panini spelling by default

The template CI workflow calls the shared Panini spelling action at a pinned
tag:

```yaml
jobs:
  spelling:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: geo-gaussian/panini/actions/spell-check@v0.5.0
```

Panini supplies the British English baseline, shared vocabulary, common
exclusions and project-configuration merging. A derived repository needs no
Panini configuration for normal use. Add a minimal `panini.yaml` only for
project-specific terms, ignore paths or dictionaries, for example:

```yaml
spell-overrides:
  words:
    - projectterm
  ignore-paths:
    - testdata/**
```

Panini's reusable workflow remains available as a compatibility entry point for
existing consumers and job-level cases that need one; new configurations should
use the composite action.

### 🖨️ Optional Gutenberg rendering

Repositories that generate printable documents can add a job that invokes the
Gutenberg action pinned to a release tag:

```yaml
jobs:
  documents:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: geo-gaussian/gutenberg/actions/print@v0.2.0
        with:
          source: docs
          output: bin/docs
```

Gutenberg is not enabled in the default template workflow because not every
repository renders documents. Follow the module conventions for pins, upgrades,
configuration precedence and generated output.

## 📝 Style

Follow [CONTRIBUTING.md](./CONTRIBUTING.md) for prose and review conventions.
The Bun formatter and EditorConfig define the formatting settings. Spelling is
checked in CI through Panini; keep any project-specific spelling exceptions
narrowly scoped.
