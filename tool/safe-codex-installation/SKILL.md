---
name: safe-codex-installation
description: Safety protocol for installing, updating, or removing Codex skills, plugins, MCP servers, hooks, agents, harnesses, CLIs, and tools that may modify ~/.codex, ~/.agents, config.toml, rules, hooks, agents, plugins, auth, state, or global agent behavior. Use before any skill/plugin/harness/MCP/tool installation, especially commands like npx skills add, ctx7 setup, get-shit-done-cc, spec-kit setup, plugin installs, or anything that can change Codex configuration.
---

# Safe Codex Installation

Use this skill before installing or updating anything that can change the agent environment. The default posture is: inspect, classify risk, create rollback points, then ask explicit approval before touching global state.

## Non-Negotiable Rule

Never treat an installer as a simple skill install until proven. If a command may write to `~/.codex/config.toml`, `~/.codex/hooks`, `~/.codex/agents`, `~/.codex/plugins`, `~/.codex/rules`, auth files, state databases, MCP configuration, or global agent behavior, stop and run this protocol first.

## Risk Classes

- **Low risk**: A single standard skill folder containing `SKILL.md`, optional `references/`, `scripts/`, or `assets/`. It does not edit global config, hooks, agents, plugins, auth, or state.
- **Medium risk**: Plugin, MCP, CLI setup, or skills installer that may add config files or environment settings but does not replace global Codex behavior.
- **High risk**: Harness/framework/meta-agent installers that add hooks, agents, config sections, global state, SDKs, background checks, or many skills. Examples: GSD/get-shit-done, broad framework installers, MCP auto-setup that edits Codex config.

## Required Protocol

1. **Inspect first**
   - Read README/install docs.
   - Identify whether it is a skill, plugin, MCP server, CLI, or harness.
   - Prefer official docs and source files over assumptions.

2. **Classify risk**
   - State the risk class and why.
   - Name expected write targets.

3. **Create rollback point**
   - Low risk: confirm destination skill path does not already exist.
   - Medium/high risk: back up `config.toml`, relevant skill/plugin/agent/hook directories, and any manifest/state file the installer says it will edit.

4. **Prefer sandbox install**
   - If possible, install into a temporary `CODEX_HOME` or custom destination first.
   - Inspect resulting files before touching the real Codex home.

5. **Present change plan**
   - Tell the user: command, risk class, files likely to change, rollback path, and known caveats.
   - Ask explicit approval. Do not proceed on vague approval for high-risk installs.

6. **Install with bounded command**
   - Avoid broad persistent approval prefixes for installers.
   - Do not request prefix rules for commands that can modify arbitrary config unless narrowly scoped and justified.

7. **Verify and summarize**
   - List files/directories created or modified.
   - Check whether expected commands/skills are visible.
   - Report warnings exactly, especially unresolved path rewrites or config edits.

8. **Rollback readiness**
   - If anything breaks, use the backup first. Do not improvise edits to global config without inspecting the diff.

## Red Flags

Pause and ask before continuing if an installer:

- edits `config.toml`
- adds hooks
- adds agent roles/subagents
- writes to auth/state/sqlite files
- installs more than a few skills unexpectedly
- changes model settings, sandbox settings, or project trust settings
- emits warnings about path rewrites or unsupported clients
- requires login, OAuth, API keys, or persistent credentials
- starts background services or session hooks

## Output Template

Before install, say:

```text
Risk class:
Expected writes:
Backup plan:
Sandbox/dry-run plan:
Install command:
Rollback path:
Approval needed:
```

After install, say:

```text
Installed:
Modified:
Warnings:
Verification:
Rollback location:
Next step:
```

## Special Lesson: GSD Incident

A command advertised as minimal can still install a full framework. Treat broad harness installers as high risk unless a sandbox install proves otherwise. Do not assume flags like `--minimal` limit writes until verified by file diff or manifest.

## Relationship To Other Skills

Use `metric-driven-iteration` to define success metrics for the installation. Use this skill to protect global Codex state before executing the installation.