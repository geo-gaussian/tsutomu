# 🤝 Contributing

## 🚀 Getting Started

Follow [DEVELOPMENT.md](./DEVELOPMENT.md) to install dependencies, configure
the local hook, and run checks. Review [AGENTS.md](./AGENTS.md) for the shared
working conventions used by coding assistants.

## 🧭 Making Changes

- Use the Spec Kit workflow for substantial feature work and review the
  specification and plan before implementation.
- Keep changes focused, preserve unrelated work, and update relevant
  documentation when behaviour changes.
- Add focused tests for new or changed executable behaviour and relevant
  failure cases. Run applicable checks and report what was not verified.
- Do not change managed Spec Kit assets unless the task or workflow requires it.

## 🏷️ Ticket Identifiers

Each repository binds one ticket key as `ticket-key` in root `project.yaml`.
The template ships the intentionally invalid placeholder `CHANGE-ME`; replace
it with the chosen key before creating the first ticket. The key is two to six
uppercase ASCII letters or digits, starts with a letter and contains no hyphen
(for example `ABC`). It names the repository's issue namespace, not a GitHub
Project board;
a board may show issues from several repositories, and a repository may appear
on several boards. Choose a key that does not collide with other repositories
that share a board or cross-reference tickets.

A ticket identifier takes the form `<TICKET-KEY>-<NNN>`, where `<NNN>` is the
repository's issue number padded to at least three digits with leading zeroes:
`ABC-001` through `ABC-099`, `ABC-100`, `ABC-1000`. Do not add extra padding and
do not use `ABC-000`. Strip leading zeroes to find the repository issue; issue
links and closing keywords keep the unpadded number, such as `Closes #42` for
`ABC-042`. Create the issue first, then edit its title to start with
`<TICKET-KEY>-<NNN>: ` before branching. Issue numbers are shared with pull
requests and discussions, so gaps are expected and numbers are never reused.

Issue titles use a simple present/imperative phrase after the identifier, for
example `ABC-042: Enforce ticket-key padding`. Pull request titles and commit
subjects use a gerund phrase, for example `ABC-042: Enforcing ticket-key
padding`; apply the same capitalisation, British spelling, 72-character and
no-trailing-full-stop rules as other project prose. Discussion titles have no
grammatical rule unless the project defines one, such as a spike naming
pattern. Identifiers, references and tags created before a convention change
remain unchanged and are not renumbered or rewritten.

## 📝 Style and Review

Use British English in project-authored prose and relevant emojis in Markdown
headings at levels 1–3. Preserve headings required by Spec Kit or other tools.
Follow EditorConfig and the Bun formatter, and retain published external names
and identifiers. Use `.yaml` for new project-authored YAML files while
preserving required managed filenames.

Before submitting, run `bun run lint` and `bun run test`, plus any other checks
applicable to the change. Describe the change and its impact in the pull
request template, with the exact validation commands and results. Do not claim
that unavailable scripts passed.

## 🔐 Security

Keep secrets out of source, logs, examples, and fixtures. Follow
[SECURITY.md](./SECURITY.md) for dependency practices and private reporting.
