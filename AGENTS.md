# AGENTS.md

## 1. Project Identity

Public developer portfolio for a Full-Stack Developer & Business Analyst.
pnpm workspaces monorepo.

- `apps/web`: ACTIVE. Next.js public portfolio. No admin, no database.
- `apps/api`: LATER. Do not create or modify unless a task says so.
- `packages/shared`: LATER. Do not create or modify unless a task says so.

## 2. Documentation Map

Detailed documentation is in `.opencode/docs/`. Read the files listed for your task. Do not assume what they say.

| File                   | Read when                                           | Who edits it                |
| ---------------------- | --------------------------------------------------- | --------------------------- |
| `docs/RULES.md`        | **Always**, before writing code                     | Owner                       |
| `docs/MEMORY.md`       | **Always**, at session start                        | Agent (updates at task end) |
| `docs/PRD.md`          | Scope, features, pages, "should we build X?"        | Owner only                  |
| `docs/ARCHITECTURE.md` | New route, folder, dependency, data flow, rendering | Owner approves changes      |
| `docs/DESIGN.md`       | Any UI, styling, layout, motion, component          | Owner approves changes      |
| `docs/SKILLS.md`       | Before starting, to choose matching skills          | Owner                       |
| `docs/AUDIT.md`        | At task end (append), during review                 | Agent (appends)             |

Skill files live in `.opencode/skills/<name>/SKILL.md`. Load a skill only when its trigger in `docs/SKILLS.md` matches the task.

## 3. Session Start Checklist

1. Read `docs/RULES.md` and `docs/MEMORY.md`.
2. Read the other docs that match the task (table above).
3. Read `docs/SKILLS.md` and load matching skills.
4. Read every existing file you plan to modify before editing it.

## 4. Non-Negotiable Rules

**Git**

- Never run `git commit`, `git push`, `git reset`, `git rebase`, `git merge`, `git stash drop`, or any command that changes history or remotes.
- Read-only git is allowed: `git status`, `git diff`, `git log`.
- The owner commits after reviewing the diff.

**Language**

- All user-facing text is English: UI, metadata, alt text, aria-labels, errors, 404, footer.
- Code, comments, file names, and docs are English.
- Malayalam never appears in code or UI.

**Scope**

- One task per session. Execute only the task selected by `/read-tasks`.
- Stay inside the task's `Scope`. Do not touch `Out of scope` items.
- Do not start the next task.

**Write permissions**

- Do not edit TASK_SPEC.md. Task status is owner-controlled. Report the task in chat and append to AUDIT.md.
- Other docs (`PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `SKILLS.md`) are read-only unless the task explicitly asks you to change them.

**Secrets**

- Never read, print, or commit `.env` or any secret value. Only `.env.example` may be read and edited.
- Never add a real credential, token, or internal URL to any file.

**No invention**

- Never invent facts, numbers, dates, company names, links, or testimonials.
- If a required value is missing, leave that item out (`isPublished: false` or omit the field) and list it in your report and in `docs/MEMORY.md` under "Missing content".

**Versions**

- Never use dependency versions from memory.
- Check versions with `pnpm view <package> version`.
- Check APIs against official docs or the installed package source.
- Do not use deprecated APIs.

**Verification**

- A task is done only when all verification commands pass and the output summary is in your report.

## 5. Commands (run from repo root)

```
pnpm install
pnpm --filter web dev          # http://localhost:3000
pnpm --filter web typecheck
pnpm --filter web lint
pnpm --filter web test
pnpm --filter web build
```

## 6. Task-End Procedure

1. Run every command in the task's `Verify` field, then the standard chain: typecheck, lint, test, build.
2. Do not edit TASK_SPEC.md. Task status is owner-controlled. Report the task in chat and append to AUDIT.md.
3. Append a verification entry to `docs/AUDIT.md` using the entry template in that file.
4. Update `docs/MEMORY.md`: status table, new decisions, open questions, missing content.
5. Report to the owner:
   - Files created or changed (tree)
   - Exact versions installed
   - Command results (summary)
   - Open questions and missing content fields

## 7. Stop and Ask When

- The task conflicts with `PRD.md`, `ARCHITECTURE.md`, or `DESIGN.md`.
- The task needs a dependency that is not listed in the task.
- The task needs a file outside its `Scope`.
- A required content value is missing and the task cannot be completed without it.
- You are unsure whether an API or version is correct.

Ask first, then wait for the answer. Do not guess.
