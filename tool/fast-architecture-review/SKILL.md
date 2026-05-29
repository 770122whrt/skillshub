---
name: fast-architecture-review
description: "Quickly read and review an unfamiliar codebase or project architecture before making changes. Use when the user asks to understand a new project, fast-review architecture, onboard into a repo, inspect local agent/skill/rule instructions, map modules and boundaries, identify risks, or decide how to proceed before implementation."
---

# Fast Architecture Review

Use this skill to build a reliable first-pass architecture map of an unfamiliar repository. The goal is not to read every file; the goal is to identify the project's rules, layers, entry points, critical flows, risks, and verification path quickly enough to act safely.

## Operating Principle

Read with a purpose. Start from local contracts, then verify those contracts against code. Treat documentation as a claim until the implementation confirms it.

Do not modify files unless the user explicitly asks for changes. If the user asks for a review, lead with risks and findings instead of a long tour.

## 1. Establish The Reading Goal

Infer the goal from the user's wording when possible:

- **Onboarding**: explain what the project is and how it is organized.
- **Architecture review**: check boundaries, dependency direction, data flow, and rule compliance.
- **Change readiness**: find the files, tests, and risks relevant to an upcoming change.
- **Project hygiene**: inspect local agent instructions, skills, rules, scripts, CI, and validation commands.

If the goal is ambiguous and the next step could change the scope dramatically, ask one concise question. Otherwise proceed with the most likely mode and state the assumption.

## 2. Load Local Contracts First

Look for project-specific instructions before reading implementation details:

```bash
rg --files -g 'AGENTS.md' -g 'README*' -g 'package.json' -g 'pnpm-workspace.yaml' -g 'turbo.json' -g '.cursor/rules/**' -g '.codex/rules/**' -g '.claude/rules/**' -g '.codex/skills/**/SKILL.md' -g '.agents/skills/**/SKILL.md'
```

Prioritize:

1. Root instructions such as `AGENTS.md` or similar agent guides.
2. Project rules in `.cursor/rules`, `.codex/rules`, `.claude/rules`, or equivalent folders.
3. Project-local skills in `.codex/skills` and `.agents/skills`.
4. README, package manager files, workspace configuration, scripts, CI, and tests.

If a compatibility rule file only points to another file, follow the pointer and read the canonical target. Prefer canonical rules over summaries.

If the project provides a more specific skill or rule set for architecture review, use it as the source of truth after this initial scan.

## 3. Build The Project Map

Use fast file discovery and targeted reads:

```bash
rg --files
rg --files -g 'package.json' -g 'pyproject.toml' -g 'Cargo.toml' -g 'go.mod' -g 'tsconfig*.json'
```

Identify:

- technology stack: language, framework, runtime, package manager, build/test tools, major libraries, deployment or persistence stack when visible
- package/workspace layout
- app entry points
- public exports and library boundaries
- core domain modules
- UI/view/rendering modules
- state stores, schemas, events, commands, services, persistence, and tests
- generated code or vendor-like folders to avoid over-reading

Classify each major directory by responsibility before diving into file internals.

## 4. Trace Real Flows

Pick one to three representative flows instead of scanning everything linearly. Good flows include:

- application startup and provider/store initialization
- a user action from UI/tool/command to state mutation
- a domain object from schema to renderer/view/output
- persistence, API, background job, or integration boundary
- test path for a core behavior

For each flow, record the evidence chain as `entry -> state/domain -> side effect/render/output -> test/validation`.

## 5. Check Architecture Health

Look for high-signal risks:

- documented layers do not match actual imports or file locations
- lower-level packages import higher-level UI/app/editor code
- core/domain logic depends on rendering, browser, framework, or live UI objects without an explicit bridge rule
- stores contain business logic, async work, heavy derived data, or broad subscriptions
- app shells accumulate reusable domain/editor behavior
- duplicated concepts exist across packages with inconsistent names
- tests do not cover the critical flow that future changes would touch
- local skills/rules are stale, conflicting, or point to missing files

Distinguish confirmed findings from hypotheses. Include the command, file, or code path that supports each conclusion.

## 6. Verify Minimally

Before claiming confidence, run the smallest relevant validation that is safe in the current context:

- `git status --short` to notice pre-existing local changes.
- package scripts such as typecheck, lint, test, or build when relevant and affordable.
- targeted grep/import scans for boundary claims.
- project-specific validation commands from README, rules, skills, or CI.

If verification is skipped, say why and lower the confidence level.

## 7. Output Format

For onboarding or fast scan, return:

- **Project read**: one-sentence description of what the project appears to be.
- **Architecture map**: major layers/modules and their responsibilities.
- **Local contracts**: agent files, skills, rules, and whether they appear authoritative or stale.
- **Critical flows**: the 1-3 flows traced, with file references.
- **Risks**: confirmed issues first, then uncertain concerns.
- **Technology stack**: runtime, framework, package manager, build tools, state/data/rendering libraries, and persistence/deployment clues.
- **Fastest implementation path**: the shortest safe route for the user's likely goal: files to open first, existing patterns to copy, commands to run, and the layer where the change should live.
- **How to proceed**: next commands or files to open for the user's goal.
- **Confidence**: high/medium/low with the reason.

For review mode, lead with findings by severity, then give a short summary. Do not invent nits to appear thorough.

## 8. Style Rules

Be concise. Prefer file references, commands, and evidence over broad summaries. Do not pretend the scan is exhaustive. Say what was read, what was verified, and what remains unknown.

