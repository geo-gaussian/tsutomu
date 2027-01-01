# 🧭 SDD Template

Template for Spec Driven Development (SDD) using Spec Kit assets and
geo-gaussian module workflows.

## 🚀 Getting Started

Install Bun 1.5.0, then run:

```sh
bun install --frozen-lockfile
bun run setup-hooks
```

Before creating the first ticket, replace the `CHANGE-ME` placeholder in
[`project.yaml`](./project.yaml) with the repository ticket key; see
[CONTRIBUTING.md](./CONTRIBUTING.md#-ticket-identifiers) for the identifier
format and title grammar. This template repository itself tracks process work
under the `SDD` key; derived repositories must choose their own key.

The starter constitution in
[`.specify/memory/constitution.md`](./.specify/memory/constitution.md) keeps
the shared geo-gaussian constitution core. Replace its project-specific
placeholders and ratify it before leaving the `seed` profile; keep generic
process and quality-check procedures in the repository guidance and modules.

Run the setup command once per clone. It sets Git's local `core.hooksPath` to
`.githooks`, replacing any existing local hooks path. The pre-commit hook runs
`bun run lint` against the working tree, checking formatting, code linting,
project configuration and types. Run the same command manually to check without
committing.

## ✅ Checks

```sh
bun run lint
bun run test
```

GitHub Actions runs these checks on pushes to `main` and version tags, and on
pull requests targeting `main`. CI also runs the shared Panini spelling
workflow at a pinned release tag. To require checks before merging, configure
branch protection or a ruleset to require the `lint` status check.

## 🪜 Process Profiles and Repository Catalogue

- [PROFILES.md](./PROFILES.md) defines the Seed, Active and Delivery profiles,
  baseline and optional rules, and the language-adapter contract including Go,
  TypeScript/Node and Bun, C#/.NET, Shell, C/C++, Terraform and documentation.
- [REPOSITORIES.md](./REPOSITORIES.md) catalogues the non-forked
  `geo-gaussian` repositories with proposed profiles, adapters and archive
  decisions.

## 🧑‍🏫 Agent Skills

Canonical portable process skills live under `skills/<skill-name>/SKILL.md`
following the shared
[module conventions](https://github.com/geo-gaussian/.github/blob/main/MODULES.md#-agent-skills).
They are owned here rather than by consumer repositories and are installed in
consumers under `.agents/skills/sdd-template-<skill-name>/` with provenance
metadata. Current skills cover Spec Kit workflows, pull request lifecycle,
ticket audits and phase exits.

## 🧩 Modules and Templates

- [Panini](https://github.com/geo-gaussian/panini) provides the shared British
  English spelling baseline by default through the CI workflow.
- [Gutenberg](https://github.com/geo-gaussian/gutenberg) is documented as an
  optional pinned workflow for repositories that render documents.
- [MODULES.md](https://github.com/geo-gaussian/.github/blob/main/MODULES.md)
  defines the shared module conventions, configuration precedence and release
  pinning expectations.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines,
[DEVELOPMENT.md](./DEVELOPMENT.md) for setup, project configuration and module
workflow guidance, and [AGENTS.md](./AGENTS.md) for coding assistant guidance.
