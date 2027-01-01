# 🗂️ Repository Catalogue

This catalogue covers non-forked repositories owned by the `geo-gaussian`
organisation. It records the proposed process profile and adapter for each
repository. Forks remain outside the catalogue unless they become independent
repositories.

| Repository                         | Visibility | Adapter or stack               | Proposed profile  | Notes                                                                                                                |
| :--------------------------------- | :--------- | :----------------------------- | :---------------- | :------------------------------------------------------------------------------------------------------------------- |
| `.github`                          | Public     | TypeScript/Bun                 | `active`          | Organisation defaults, policy automation, community health files and shared hooks                                    |
| `alg`                              | Public     | Unspecified; no implementation | `seed` or archive | README and licence only; dormant since 2023 — archive unless revived                                                 |
| `bering`                           | Public     | Go                             | `delivery`        | Staged database schema project with roadmap, specs and phased delivery                                               |
| `bernays`                          | Private    | TypeScript/Node                | `seed`            | Initial template only; replace the starter guidance before moving to Active                                          |
| `drucker`                          | Private    | Unspecified; no implementation | `seed`            | README and licence only; choose a stack when work starts                                                             |
| `gauss`                            | Public     | Unspecified; no implementation | `seed`            | README and licence only; choose a stack when work starts                                                             |
| `gutenberg`                        | Public     | TypeScript/Bun                 | `active`          | Document rendering capability module; released `v0.1.0`                                                              |
| `harry`                            | Public     | Go                             | `delivery`        | Phased FreeBSD jail manager with E2E and phase-exit evidence                                                         |
| `inscience`                        | Public     | C/C++                          | `active`          | Mathematics and DSP libraries with a Makefile and tests                                                              |
| `jarnik`                           | Public     | Shell and infrastructure       | `seed`            | Early build-system prototype; move to Active when checks and docs are established                                    |
| `jastrz`                           | Public     | Shell and infrastructure       | `seed`            | Early ergonomics prototype and configuration                                                                         |
| `kant`                             | Private    | Documentation and content      | `seed`            | Internal knowledge base in early setup                                                                               |
| `lattephp`                         | Public     | Archived                       | Archived          | Already archived                                                                                                     |
| `luhn`                             | Public     | C/C++ and Shell                | `seed` or archive | Dormant since 2018 with a README-only implementation — archive unless revived                                        |
| `luotonen`                         | Private    | Shell and infrastructure       | `active`          | Reverse proxy configuration with Nginx and documentation checks                                                      |
| `panini`                           | Public     | TypeScript/Bun                 | `active`          | Spelling capability module; released `v0.3.0`                                                                        |
| `platinum-image`                   | Private    | Shell and infrastructure       | `active`          | Reproducible host image build with stages, tests and configuration                                                   |
| `sdd-template`                     | Private    | TypeScript/Bun                 | `active`          | Process template repository; its root `project.yaml` ships the `seed` placeholder for derived repositories           |
| `ted-codd`                         | Private    | Shell and infrastructure       | `seed`            | Early database schema image; promote when checks and delivery docs exist                                             |
| `terraform-provider-pfsense-nexus` | Public     | Go and Terraform               | `active`          | Terraform provider with unit and acceptance test suites                                                              |
| `theodorus`                        | Private    | C#/.NET                        | `seed`            | Initial .NET authentication API structure; promote when implementation and checks exist                              |
| `utz`                              | Public     | C/C++                          | `seed`            | Newly transferred C++ unit-testing library; last updated in 2020 — refresh baseline and assess for Active or archive |
| `wireguard-connect`                | Public     | TypeScript/Node and Shell      | `active`          | GitHub Action with unit tests, specifications and documentation                                                      |

## 🔄 Transfers and Exclusions

- `utz` transferred from `zatarain` into the organisation on 2026-12-31 and is
  included in the catalogue above.
- Forks and external mirrors are excluded unless they become independent
  organisation repositories.
- Archive candidates remain listed while active; after archival, record the
  archival date in the notes.

## 🔗 Related Documentation

- [Process profiles and language adapters](./PROFILES.md)
- [SDD Process project](https://github.com/orgs/geo-gaussian/projects/2)
