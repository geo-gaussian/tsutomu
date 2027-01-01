# 🏗️ Template Architecture

## 🎯 Purpose

This repository provides a starting point for spec-driven development. It does
not yet define an application architecture; projects created from it should
replace this description with their own components and design decisions.

## 🧩 Repository Structure

- `project.yaml` at the root holds tool-agnostic repository metadata: schema
  version, ticket key and process profile.
- `.specify/` holds the Spec Kit configuration, templates, scripts and
  workflow. Its constitution currently contains example placeholders.
- `.github/skills/` provides Spec Kit skills; `.github/workflows/` contains the
  Bun-native lint and test workflow plus the pinned Panini spelling action step.
- `.githooks/` and `scripts/install-hooks.mts` provide an opt-in local
  pre-commit check.
- `scripts/project-config.mts` validates `project.yaml`; `scripts/validate-project.mts`
  exposes validation through `bun run validate:project`.
- Root configuration files define Bun, formatter, linter, TypeScript and
  EditorConfig settings.

See [DEVELOPMENT.md](./DEVELOPMENT.md) for setup, checks, project configuration
and module workflow guidance.
