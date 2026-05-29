---
name: documentation-contract-audit
description: "Audit and repair documentation contract drift between a repository's docs, agent instructions, rules, skills, manifests, and real code structure. Use when the user asks for project/agent periodic inspection, documentation drift checks, README/AGENTS/rules/skills consistency, architecture-doc alignment, or a minimal docs repair plan before or after structural code changes."
---

# Documentation Contract Audit

Use this skill to check whether a repository's explanatory documents still match the real codebase. The goal is to find and repair factual drift in docs, agent instructions, rules, skills, setup commands, package maps, and implementation paths.

Do not treat this as a style rewrite. The priority is contract accuracy: paths, ownership, commands, entry points, source-of-truth rules, and fastest safe implementation paths.

## Output Language

Match the user's language for headings and explanations. Keep code identifiers, commands, file paths, package names, API names, and established technical terms literal.

## When To Use

Use this skill for these scenarios:

- The user asks for a regular or periodic project inspection.
- The user asks whether README, AGENTS, rules, or skills still match the code.
- The user reports that docs and implementation may have drifted.
- A repo changed package boundaries, moved files, changed commands, or added a new app/package.
- An agent needs to onboard into a repo and verify local instructions before implementation.
- The user wants to turn project-specific findings into a repeatable skill, hook, or script.
- A docs-only repair is needed after architecture changes.

## Core Principle

Find the canonical source of truth first, then verify it against the implementation. Treat docs as claims until code and manifests confirm them.

Common canonical sources include:

- `AGENTS.md` or equivalent agent entrypoints
- `.cursor/rules/**`, `.codex/rules/**`, `.claude/rules/**`
- project-specific contract files such as `DOCUMENTATION-CONTRACT.md`
- package manifests and workspace config
- CI workflows and scripts

If the project declares a canonical rule source, follow that declaration. If compatibility files only point to canonical files, follow the pointers before judging drift.

## Audit Workflow

1. Check the working tree.
   - Run `git status --short`.
   - Note unrelated dirty files and do not modify them.

2. Locate contract files.
   - Root docs: `README*`, `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, setup docs.
   - Package docs: package-level `README*` files.
   - Rules: `.cursor/rules/**`, `.codex/rules/**`, `.claude/rules/**`.
   - Skills: `.codex/skills/*/SKILL.md`, `.agents/skills/*/SKILL.md`, `.claude/skills/*/SKILL.md`.
   - Manifests: `package.json`, workspace config, `pyproject.toml`, `Cargo.toml`, `go.mod`, CI workflows.

3. Identify the source-of-truth model.
   - Which file owns architecture rules?
   - Which file owns human onboarding?
   - Which files are only compatibility pointers?
   - Which files are operational workflows rather than architecture specs?

4. Build the real code map.
   - List apps/packages/modules.
   - Read package manifests and public exports.
   - Sample entry points, stores, tools, systems, renderers, services, tests, or equivalent project primitives.
   - Verify setup commands and ports from scripts, not prose.

5. Compare documents against reality.
   - Paths exist and point to the right layer.
   - Package ownership matches current manifests and imports.
   - Commands, package manager, runtime, ports, and build/test tasks match scripts.
   - Rules and skills do not duplicate stale architecture facts.
   - Compatibility files still point to canonical rules.
   - README summaries do not conflict with canonical rules.

6. Classify drift.
   - **Must fix**: factual contradiction with code, manifests, or canonical rules.
   - **Should fix**: wording likely to mislead future work.
   - **Leave alone**: style, tone, or harmless simplification.

7. Propose or apply a minimal repair.
   - If the user asked for a report, do not edit files.
   - If the user asked for repair, edit only confirmed drift.
   - Prefer references to canonical rules over duplicating rules.
   - Do not change business code during a documentation-contract repair unless the code is the proven source of drift.

8. Feed the learning back.
   - Stable judgment workflow -> skill.
   - Deterministic path/command/pointer checks -> script or hook.
   - Project-specific architecture rule -> project rule files.
   - Human onboarding correction -> README.
   - Agent entry correction -> AGENTS or equivalent.

## Drift Categories

Use these labels in findings:

- **Path drift**: documented path no longer exists or moved.
- **Layer drift**: documented ownership no longer matches package/module boundaries.
- **Responsibility drift**: documented responsibility moved to another layer.
- **Command drift**: install/dev/build/test command, package manager, or port is wrong.
- **Source-of-truth drift**: a doc or skill duplicates canonical rules and falls behind.
- **Compatibility drift**: assistant-specific pointers no longer point to canonical rules.
- **Scope drift**: a document accumulates details outside its role.
- **Terminology drift**: the same concept is named inconsistently across docs and code.

## Repair Rules

- Keep the change set narrow.
- Fix facts before prose quality.
- Do not create another architecture source of truth.
- Separate repo documentation changes from user-level skill changes unless the user asks to combine them.
- Preserve unrelated dirty files.
- Update the contract protocol document if the repair teaches a reusable inspection rule.

## Output Format

For an audit report, return:

- Scope inspected
- Source-of-truth model
- Confirmed drift, grouped by severity and category
- Healthy contract points
- Minimal repair plan
- Candidate automation
- Remaining unknowns and confidence

For a completed repair, return:

- Files changed
- Drift fixed
- Validation run
- Remaining dirty files not touched
- Follow-up recommendation
