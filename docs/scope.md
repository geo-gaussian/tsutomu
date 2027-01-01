# 🛡️ Tsutomu Module Scope

Tsutomu is a geo-gaussian capability module for sensitive-information and security auditing. It is named after Tsutomu Shimomura, a computer security expert. This document records the agreed initial scope from SDD-034 before implementation begins.

## 🎯 Purpose and status

Tsutomu provides deterministic, secret-safe auditing of project-authored documents, code, configuration and fixtures for accidental sensitive-information exposure, credentials and security policy violations. It complements the other modules:

- Panini owns spelling, orthography and language correctness.
- Joyce owns prose composition and document style.
- Bjarne owns code quality, engineering practices and review.
- Gutenberg owns document rendering and PDF generation.
- `sdd-template` and `.github` own SDD process, repository automation and platform security guidance.

Tsutomu is currently in the `seed` profile. Implementation begins after this scope is accepted; the first public release will be `v0.1.0`.

## 🧭 Responsibility boundaries

### ✅ Tsutomu owns

- Sensitive-information and secret auditing across project-authored files, including private keys, tokens, credentials, credential-bearing URLs, secret assignments and configurable private identifiers or personal-data patterns.
- A threat model, severity policy, deterministic rule engine, configuration, allowlists, false-positive controls, baselines and secret-safe reporting.
- Local CLI and composite action entry points for the same audit implementation.
- Professor-style AI agent skills that teach prevention and safe handling without echoing secret values.
- Orchestration of dependency and supply-chain audit adapters within the security audit domain once scoped and implemented.

### 🚫 Tsutomu does not own

- **Spelling, orthography and language correctness:** Panini.
- **Prose composition and document style:** Joyce.
- **Code quality, maintainability and engineering review:** Bjarne, including inline-program, complexity, code-size and dependency-declaration hygiene rules.
- **Document rendering and PDF generation:** Gutenberg.
- **Repository process, release and hook automation:** `sdd-template` and `.github`.
- **Platform secret scanning, access control, incident response, credential rotation or host security:** external platform security controls and repository `SECURITY.md` guidance remain authoritative. Tsutomu reports findings and remediation guidance; it MUST NOT rotate credentials, access external systems or perform incident response.
- **Runtime, network, penetration, container or infrastructure security testing:** outside the initial module scope; broader SAST/DAST or IaC adapters require a reviewed scope update.
- **Git history rewriting or automatic secret removal:** Tsutomu is read-only and MUST NOT rewrite history, edit files or apply redaction automatically in the initial module.
- **Guaranteeing the absence of secrets:** a clean result is evidence from the configured checks, not a guarantee; documentation and skills MUST NOT overstate it.

## 🚨 Threat model

The initial threat model targets accidental sensitive-information exposure in repository content:

- committed private keys, tokens, passwords, API keys and connection credentials;
- credential-bearing URLs and configuration values;
- private hostnames, internal identifiers or personal-data patterns when explicitly enabled;
- secret-like values in examples, fixtures, tests, documentation, issue or pull-request templates and configuration;
- false negatives from generated, binary or unsupported formats and from secrets that do not match configured rules.

Tsutomu does not protect against a malicious author deliberately hiding secrets, does not replace platform secret scanning and does not scan external services or live infrastructure by default. No content is sent to an AI service, external API or telemetry endpoint.

## 🔐 Secret-safe reporting

Secret safety is a first-class requirement:

- Reports, diagnostics, SARIF, logs, errors, tests and baseline entries MUST NOT contain raw secret values, decoded values, reversible encodings or context snippets that reveal the value.
- Findings include the rule identifier, repository-relative path, line and column, severity, match length or redacted placeholder, confidence and safe remediation guidance.
- Matched content is untrusted input. Rendering and terminal output MUST escape or replace it rather than echo it.
- Baselines and allowlists use non-secret rule and path locators or generated fingerprints that do not expose the value; they MUST NOT store raw matches or low-entropy reversible hashes.
- Diagnostics MUST fail closed when safe reporting cannot be guaranteed; a tool error is preferable to printing a secret.
- Findings may be written to SARIF or text files through `--output`; secret-safe guarantees apply to every serialisation.

## 📚 Rule families and initial checks

Initial rules are deterministic and conservative. High-confidence checks are enabled early; heuristic or broad identifier checks are opt-in until pilots calibrate false positives.

- **Secrets (`secrets`):**
  - `secrets/private-key` (error): private key blocks and known private-key formats.
  - `secrets/api-token` (error): known token and key formats with strong contextual validation.
  - `secrets/credential-url` (error): URLs containing embedded credentials, reported without the credential.
  - `secrets/secret-assignment` (warn): secret-like keys assigned concrete values, with placeholder, environment-reference and example-value exclusions.
- **Sensitive identifiers (`sensitive`):**
  - `sensitive/private-hostname` (off initially): private hostnames, internal addresses or identifiers from configured patterns.
  - `sensitive/personal-data` (off initially): configurable personal-data patterns, enabled only with explicit repository policy.
- **Dependency and supply-chain audit (`dependencies`):**
  - `dependencies/audit` (off initially): pinned dependency vulnerability or supply-chain audit adapters within Tsutomu's security domain, implemented after the initial secret-audit release.

## ⚙️ Configuration, allowlists and false positives

Module defaults live in `config/tsutomu.yaml` and ship with each pinned release. Repositories may add an optional root `tsutomu.yaml`; configuration precedence is module defaults, then repository configuration, then CLI or action inputs.

The initial default rules are:

```yaml
version: 1

rules:
  secrets:
    private-key:
      severity: error
    api-token:
      severity: error
    credential-url:
      severity: error
    secret-assignment:
      severity: warn
  sensitive:
    private-hostname:
      severity: off
    personal-data:
      severity: off
  dependencies:
    audit:
      severity: off

allowlists:
  paths: []
  rules: []
```

- High-confidence secret rules are errors by default; heuristic secret assignment starts as a warning.
- Private identifier, personal-data and dependency-audit rules are off until pilots justify thresholds and allowlist policy.
- Allowlist entries MUST be narrow, declarative and reviewable, identifying the rule, path or glob and a rationale or label. Wildcards that suppress whole rule families or broad directories require explicit maintainer review.
- Baselines are repository-owned and stored separately from module defaults and configuration. They record non-secret locators or fingerprints only, may not grow, and stale entries must be removed.
- Repository configuration contains only deviations; consumers MUST NOT copy module defaults or shared rule definitions.

## 🖥️ CLI and action contract

The local check command is:

```sh
tsutomu check --root <repository>
```

- Read-only by default; no automatic fixes, redaction or history changes.
- Optional `--config <path>` selects a repository configuration relative to the repository root.
- `--format text|sarif` selects the output format; `text` is the default and `sarif` emits SARIF 2.1.0 with secret-safe result properties.
- Optional `--output <path>` writes the selected report to a file instead of stdout. Relative paths resolve from the repository root; missing parent directories are created; exit status still reflects findings.
- Deterministic diagnostics with stable rule identifiers, locations, severities and safe remediation guidance.
- Exit codes: `0` clean, `1` findings or failed gate, `2` invalid input, configuration or unavailable required tool.
- Baseline support for incremental adoption of existing findings.
- The shared hook dispatcher supports check modules with module-specific commands; Tsutomu uses `tsutomu check --root <repo>`.

## 🧠 Scanner strategy and document support

The initial implementation is a module-owned deterministic scanner with pinned rule definitions and explicit file discovery:

- Scan tracked files plus non-ignored untracked repository files; respect `.gitignore` and repository exclusions.
- Skip binary files, `.git` internals, dependency and vendor directories, generated assets and managed Spec Kit files unless explicitly configured.
- Initial scanning covers text files across documentation, source, configuration, fixtures and templates; exact supported encodings and file types are documented and pinned before release.
- Do not execute repository code, follow network requests, load remote rule packs or send matched content anywhere.
- Existing scanners may be wrapped through pinned adapters only when output can be redacted before it reaches Tsutomu reporting, logging or SARIF.
- Git history scanning is deferred; current working-tree and tracked-file auditing is the initial boundary.

## 🧑‍🏫 Agent skills

Tsutomu publishes professor-style security skills from `skills/<skill-name>/SKILL.md` following the shared [module conventions](https://github.com/geo-gaussian/.github/blob/main/MODULES.md#-agent-skills), installed under `.agents/skills/tsutomu-<skill-name>/`.

Initial skills cover:

- safe handling of credentials, tokens and private keys without echoing or copying secret values;
- designing examples, fixtures and tests without real sensitive information;
- writing useful allowlists and suppressions without hiding real exposure;
- remediation guidance for rotation, revocation and safe secret storage;
- interpreting secret-safe findings and maintaining baselines responsibly.

Skills teach prevention and safe judgement; deterministic checks and receipt of findings remain the enforcement layer.

## 🧩 Entry points and releases

- **Local CLI:** `tsutomu check --root <repository>`.
- **Composite action:** `geo-gaussian/tsutomu/actions/check@<tag>` after implementation, following the shared composite action contract.
- **Reusable workflow compatibility:** `geo-gaussian/tsutomu/.github/workflows/check.yaml@<tag>` as a job-level entry point where needed.
- **Release schedule:** semantic-versioned immutable tags following `MODULES.md`; `v0.1.0` only after the CLI, initial secret checks, default configuration, safe-reporting tests and pilot evidence pass. Release notes record rules, exclusions, adapter support and migration steps.

## 🧪 Pilots and evidence

Initial pilots: `tsutomu` itself, `wireguard-connect` and `sdd-template`.

Pilot criteria and evidence requirements:

- synthetic positive fixtures for every high-confidence rule and representative negative examples;
- zero raw secret values in text output, SARIF, logs, errors, baselines and allowlists;
- deterministic ordering, stable rule identifiers and useful path/location data;
- reviewed allowlists and baselines with low false-positive noise on pilot repositories;
- no network access or external service dependency during checks;
- documented exclusions, unsupported formats and failure behaviour.

## 🌱 Deferred decisions

- Git history scanning and any history-remediation workflow.
- Automatic redaction, fix mode or repository writes.
- Broader SAST, DAST, container, runtime or infrastructure-as-code security adapters.
- Dependency and supply-chain audit adapters beyond the scoped `dependencies/audit` rule family.
- Additional private-identifier or personal-data heuristics beyond configured patterns.

## 🔗 Related documents

- [Module conventions](https://github.com/geo-gaussian/.github/blob/main/MODULES.md)
- [Constitution](./.specify/memory/constitution.md)
- [SDD-034 scope ticket](https://github.com/geo-gaussian/sdd-template/issues/34)
- [SDD-032 module skills](https://github.com/geo-gaussian/sdd-template/issues/32)
- [Bjarne module scope](https://github.com/geo-gaussian/bjarne/blob/main/docs/scope.md)
- [Joyce module scope](https://github.com/geo-gaussian/joyce/blob/main/docs/scope.md)
