# 🪜 Process Profiles and Language Adapters

This document defines the SDD adoption profiles and language adapters for
`geo-gaussian` repositories. Profiles describe how much process a repository
expects; adapters describe how a language stack implements the repository-level
checks without changing the core rules.

## 🧭 Profiles

The profile for a repository is declared in root `project.yaml` as
`process-profile`.

| Profile    | Use when                                                     | Baseline expectation                                                                                                                       |
| :--------- | :----------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `seed`     | New, empty, revived or exploratory idea                      | Purpose README, licence, security policy, valid `project.yaml`, ticket namespace and minimal collaboration templates                       |
| `active`   | Normally maintained repository                               | Seed baseline plus SDD ticket/PR discipline, CI checks through the relevant language adapter, Panini spelling and maintained documentation |
| `delivery` | Substantial phased project with explicit delivery management | Active baseline plus phase specifications, milestones, verification, exit criteria and audit evidence                                      |

Profiles describe process obligations, not repository importance, visibility or
technical stack. Moving between profiles is an explicit pull request that
updates `project.yaml` and any missing baseline documentation or checks.

## 📊 Baseline and Optional Rules

| Rule                                                  | Seed                                         | Active                   | Delivery                                       |
| :---------------------------------------------------- | :------------------------------------------- | :----------------------- | :--------------------------------------------- |
| `project.yaml` with schema version and profile        | Required                                     | Required                 | Required                                       |
| Real ticket key before first ticket                   | Required                                     | Required                 | Required                                       |
| Purpose README and licence                            | Required                                     | Required                 | Required                                       |
| Security policy                                       | Required                                     | Required                 | Required                                       |
| Issue and pull-request templates                      | Organisation defaults or minimal local files | Required                 | Required                                       |
| Ticket identifier and title grammar                   | Before first ticket                          | Required                 | Required                                       |
| Language-adapter checks in CI                         | Optional                                     | Required                 | Required                                       |
| Panini spelling workflow                              | Optional                                     | Required                 | Required                                       |
| Dependency lockfile and script protections            | Required when dependencies exist             | Required                 | Required                                       |
| Maintained development and contribution documentation | Optional                                     | Required                 | Required                                       |
| Architecture and requirements documentation           | Optional                                     | When useful              | Required                                       |
| Release notes and versioning                          | Optional                                     | Required when publishing | Required                                       |
| Module workflows pinned to released tags              | Optional                                     | Required when used       | Required when used                             |
| Phase specifications, plans and task breakdowns       | Not required                                 | Not required             | Required                                       |
| Milestones, phase epics and phase-exit audits         | Not required                                 | Optional                 | Required                                       |
| Platform, E2E or clean-host evidence                  | Not required                                 | Optional as needed       | Required where the project scope depends on it |

Baseline rules apply to Active and Delivery; Seed carries only the minimum
repository identity and safety baseline. Delivery adds phased delivery evidence
rather than changing language checks.

## 🔌 Language-Adapter Contract

A language adapter translates the core SDD checks into concrete tooling for one
stack. Each adapter must document:

- toolchain and version pinning expectations;
- formatting, linting, type-checking or compilation, and test commands;
- dependency lockfile and disabled install-script protections;
- how local commands map to CI jobs and required status checks;
- supported platform or E2E expectations where relevant;
- how the shared Panini spelling workflow is invoked.

Adapters must not change the ticket, pull-request, profile or module-pinning
rules. Repository-specific overrides belong in the repository's configuration
files and must remain declarative and reviewable.

## 🧰 Initial Adapters

| Adapter                   | Typical toolchains                                                                       | Initial repositories                                         |
| :------------------------ | :--------------------------------------------------------------------------------------- | :----------------------------------------------------------- |
| Go                        | Go modules, `gofmt`, `go vet`, `go test`                                                 | `bering`, `harry`, `terraform-provider-pfsense-nexus`        |
| TypeScript/Node and Bun   | Bun or Node with locked dependencies, formatter, linter, type checks and tests           | `.github`, `gutenberg`, `panini`, `wireguard-connect`        |
| C#/.NET                   | .NET SDK, solution or project files, build and test checks                               | `theodorus`                                                  |
| Shell and infrastructure  | POSIX shell, configuration validation and focused tests                                  | `jarnik`, `jastrz`, `luotonen`, `platinum-image`, `ted-codd` |
| C/C++                     | C or C++ compiler, build system and focused tests                                        | `inscience`, `luhn`                                          |
| Terraform                 | Terraform formatting/validation plus provider unit and acceptance tests where applicable | `terraform-provider-pfsense-nexus`                           |
| Documentation and content | Markdown formatting, link checks and spelling checks                                     | `kant` and documentation portions of other repositories      |

Repositories without an implementation yet use Seed and do not need an adapter
until their stack is chosen. A repository may use more than one adapter when it
contains a primary implementation and supporting infrastructure or Terraform
code.

## 🔗 Related Documentation

- [Repository catalogue](./REPOSITORIES.md)
- [Development guide](./DEVELOPMENT.md)
- [Contributing guide](./CONTRIBUTING.md)
- [Module conventions](https://github.com/geo-gaussian/.github/blob/main/MODULES.md)
