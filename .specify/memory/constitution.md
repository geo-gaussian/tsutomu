# 🧭 [PROJECT_NAME] Constitution

<!--
Shared geo-gaussian constitution core. Keep the core sections below, replace
every placeholder with concrete project obligations and ratify the result
before the project leaves the seed profile. Generic process, workflow, style and
quality-check procedures belong in AGENTS.md, CONTRIBUTING.md, DEVELOPMENT.md,
project.yaml profiles and capability modules; do not copy them here.
-->

## 🧱 Core Principles

### 🛡️ I. Safety First

The project MUST NOT leave its host, data, external systems or affected resources damaged, exposed or in an irrecoverable state. State-changing operations MUST be predictable and reviewable: show the planned change or provide a dry-run representation where practical, require explicit confirmation or a deliberate non-interactive opt-in for destructive or privileged actions, and isolate privileged or destructive tests from production and developer environments unless that environment is the explicit target. Risky changes MUST have a backup, validation, rollback or recovery path, and secrets or sensitive host details MUST NOT appear in source, logs, errors, fixtures, examples or generated files.

[PROJECT-SPECIFIC SAFETY BOUNDARY: name the protected host, data, service or external system; allowed interfaces; confirmation, dry-run and isolation requirements; recovery path.]

### 🧩 II. Testable Seams

Business logic MUST NOT directly invoke host tools, databases, network services or other external systems where a narrow boundary can isolate them. External effects MUST be reached through injectable interfaces or adapters with deterministic fakes, fixtures or recorded contract evidence; entry points MUST stay thin — validate, delegate, render. Untrusted input MUST be validated and passed as separate arguments, parameters or bound values instead of being interpolated into shell commands or queries.

[PROJECT-SPECIFIC SEAMS: name the external systems, boundary interfaces, adapters and test doubles or fixtures that carry this principle.]

### ✅ III. Evidence Over Assertion (NON-NEGOTIABLE)

Verification MUST be proportional to risk, and evidence MUST outrank assertion. New or changed executable behaviour MUST carry focused tests, including failure cases, and included executable packages MUST reach 100% statement coverage unless an explicit exclusion and rationale are recorded. Integration, platform, host or end-to-end evidence MUST cover risks that unit tests cannot prove; where a live environment is unavailable, deterministic fakes, contract fixtures or recorded evidence MAY be used, but the limitation MUST be reported. No capability may be documented, claimed or closed as complete without verification, and skipped, stale or failing checks MUST NOT be presented as passing.

[PROJECT-SPECIFIC VERIFICATION: list coverage exclusions, required fixture or platform evidence, and E2E or integration obligations.]

### 📐 IV. Deterministic and Reversible Design

Identical inputs MUST produce identical outputs wherever the project controls the result. Generated artefacts, build identities, state and migrations MUST be reproducible enough to compare and recover; state-changing operations MUST be idempotent where the operation permits, atomic or able to resume after interruption, and reversible or accompanied by a rollback and migration path. Version the meaning of persisted data and interfaces so compatibility and changes can be reviewed. Prefer simple, explicit designs and native capabilities to unnecessary dependencies, daemons or abstractions.

[PROJECT-SPECIFIC DETERMINISM AND RECOVERY: identify deterministic identities, persisted state, migration, rollback and compatibility rules.]

### ⚙️ V. Technology and Platform Constraints

Supported toolchains, runtimes, architectures and platforms MUST be explicitly pinned and documented. The target support matrix belongs to the project; a developer's operating system or convenience tooling MUST NOT be presented as a supported runtime. New dependencies, platform capabilities or generated build artefacts require justification proportionate to the problem, and documented local commands or CI MUST verify the supported matrix.

[PROJECT-SPECIFIC TECHNOLOGY AND PLATFORM MATRIX: list languages, pinned tool versions, supported platforms and architectures, and explicit non-goals.]

### ♻️ VI. DRY (Don't Repeat Yourself)

Every authoritative rule, behaviour, configuration default, implementation, template fragment and check MUST have one canonical home. Duplication is a defect because every copy creates another place for the maintainer to update, verify and keep consistent. Before adding code, documentation, configuration or checks, search for the existing owner and reuse or extend it through a module, shared workflow, package, profile or reference instead of copying it. A local repetition MAY be retained only when sharing would create worse coupling or a less clear abstraction, and the reason MUST be recorded.

[PROJECT-SPECIFIC SHARING BOUNDARIES: identify canonical owners, shared mechanisms and any justified local exceptions.]

### 🧭 VII. KISS (Keep It Simple and Straightforward)

Prefer the simplest design that satisfies the verified requirements. Avoid unnecessary layers, indirection, custom platforms, generated machinery, options or configuration when an existing tool or native capability is sufficient. Complexity MUST have a present need, an explicit trade-off and a maintenance owner. Simple does not mean incomplete, fragile or unverified: the required safety, evidence and compatibility obligations still apply.

[PROJECT-SPECIFIC SIMPLICITY LIMITS: identify required complexity that must not be simplified away.]

### 🌱 VIII. YAGNI (You Aren't Gonna Need It)

Build only what current reviewed requirements require. Do not add speculative abstractions, extension points, options, modules, automation or compatibility layers for hypothetical future use. Future ideas belong in tickets or roadmap items and are implemented only when a real requirement and evidence exist.

[PROJECT-SPECIFIC DEFERRED OPTIONS: record explicitly deferred capabilities that remain out of scope until a reviewed requirement exists.]

## ⚖️ Governance and Amendment Rules

This constitution governs how work is done in this repository; the BRD and reviewed specifications govern what behaviour is required. Where process and specification conflict, the specification decides behaviour and this constitution decides process, and the conflict MUST be raised rather than silently resolved. `AGENTS.md`, `CONTRIBUTING.md` and `DEVELOPMENT.md` provide day-to-day guidance and MUST remain consistent with this document.

Merge authority rests with the maintainer. Agents and automation MUST open a pull request and stop there: passing checks make a pull request ready for review, not complete. Agents MUST NOT merge, squash, rebase or otherwise land a pull request, and MUST NOT push to the default branch unless the maintainer explicitly authorises it.

Amendments MUST be proposed by pull request against `.specify/memory/constitution.md`, reviewed and ratified by the maintainer. Version numbers follow semantic versioning: MAJOR for a removed or redefined principle, MINOR for a new principle or materially expanded obligation, and PATCH for clarifications that change no obligation. Every pull request MUST state its compliance with these principles and justify any deviation; unresolved violations block merge.

**Version**: [CONSTITUTION_VERSION] | **Ratified**: [RATIFICATION_DATE] | **Last Amended**: [LAST_AMENDED_DATE]
