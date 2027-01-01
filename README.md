# 🛡️ Tsutomu

Tsutomu is a sensitive-information and security audit module for geo-gaussian
repositories. It is named after Tsutomu Shimomura, a computer security expert.

## 🚧 Status

This repository is in the `seed` profile. The initial module scope, threat
model, secret-safe reporting rules, configuration model, CLI/action contract
and pilot plan are recorded in [`docs/scope.md`](./docs/scope.md) from
[SDD-034](https://github.com/geo-gaussian/sdd-template/issues/34).

## 🚀 Getting Started

Install Bun 1.5.0, then run:

```sh
bun install --frozen-lockfile
bun run setup-hooks
```

The setup command sets Git's local `core.hooksPath` to `.githooks`, replacing
any existing local hooks path. The pre-commit hook runs `bun run lint` against
the working tree, checking formatting, code linting, project configuration and
types. Run the same command manually to check without committing.

Tickets use the `TSU` ticket key in [`project.yaml`](./project.yaml).
See [CONTRIBUTING.md](./CONTRIBUTING.md#-ticket-identifiers) for the identifier
format and title grammar.

## ✅ Checks

```sh
bun run lint
bun run test
bun run test:coverage
```

GitHub Actions runs these checks on pushes to `main` and version tags, and on
pull requests targeting `main`. CI also runs the shared Panini spelling
workflow at a pinned release tag. To require checks before merging, configure
branch protection or a ruleset to require the `lint` status check.

## 🪜 Process Profiles

- [PROFILES.md](./PROFILES.md) defines the Seed, Active and Delivery profiles,
  baseline and optional rules, and the language-adapter contract including Go,
  TypeScript/Node and Bun, C#/.NET, Shell, C/C++, Terraform and documentation.

## 🧑‍🏫 Agent Skills

Tsutomu will publish professor-style sensitive-information and security
auditing skills from `skills/<skill-name>/SKILL.md` following the shared
[module conventions](https://github.com/geo-gaussian/.github/blob/main/MODULES.md#-agent-skills).
Initial skill authoring follows the module scope in
[SDD-034](https://github.com/geo-gaussian/sdd-template/issues/34). Consumer
skills install under `.agents/skills/tsutomu-<skill-name>/`.

## 🧩 Modules

- [MODULES.md](https://github.com/geo-gaussian/.github/blob/main/MODULES.md)
  defines the shared module conventions, configuration precedence and release
  pinning expectations.
- [Panini](https://github.com/geo-gaussian/panini) provides the shared British
  English spelling baseline by default through the CI workflow.
- [Gutenberg](https://github.com/geo-gaussian/gutenberg) is documented as an
  optional pinned workflow for repositories that render documents.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines,
[DEVELOPMENT.md](./DEVELOPMENT.md) for setup, project configuration and module
workflow guidance, and [AGENTS.md](./AGENTS.md) for coding assistant guidance.
