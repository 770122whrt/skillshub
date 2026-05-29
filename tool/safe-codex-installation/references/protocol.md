# Installation Safety Protocol Reference

Use this reference when a user asks to install, update, remove, or configure skills, plugins, MCP servers, CLIs, harnesses, or agent frameworks.

## Files To Treat As Critical

Critical Codex paths:

- `~/.codex/config.toml`
- `~/.codex/rules/`
- `~/.codex/hooks/`
- `~/.codex/agents/`
- `~/.codex/plugins/`
- `~/.codex/skills/`
- `~/.codex/auth.json`
- `~/.codex/state*.sqlite`
- `~/.codex/.codex-global-state.json`
- `~/.codex/gsd-file-manifest.json` or any installer manifest

Critical shared paths:

- `~/.agents/skills/`
- `~/.agents/plugins/`
- user shell profiles and PATH settings
- MCP config files for Codex, Claude Code, Cursor, VS Code, or other clients

Do not edit auth or sqlite state manually unless the user explicitly requests a recovery operation and backups exist.

## Backup Checklist

For medium/high risk installs, create a timestamped backup directory such as:

```text
~/.codex/backups/install-YYYYMMDD-HHMMSS-<tool-name>/
```

Copy when present:

- `config.toml`
- `rules/`
- `hooks/`
- `agents/`
- relevant existing skill/plugin folders
- installer manifest files

Do not use destructive cleanup commands during backup.

## Sandbox Install Pattern

Preferred sandbox pattern:

```powershell
$env:CODEX_HOME = '<temporary path>'
# run installer in the temporary Codex home
# inspect generated files
# compare against real target expectations
```

If the installer does not honor `CODEX_HOME`, stop and report that sandboxing is unsupported or unclear.

## Diff/Inspection Checklist

After sandbox or real install, inspect:

- count of skills installed
- names of new skills
- new hooks
- new agents
- `config.toml` additions
- generated manifests
- warnings from installer output
- commands required for login/proxy/API keys

## Approval Language

For high-risk installs, require explicit approval with a sentence like:

```text
This is a high-risk global Codex install because it may change config, hooks, agents, and global behavior. I have created/identified rollback files and inspected expected writes. Do you want me to proceed with the real install?
```

Do not accept generic enthusiasm as approval for high-risk global changes.

## Rollback Notes

Rollback should usually restore files from backup rather than manually editing large generated config blocks. Before rollback:

1. identify the backup path
2. identify files changed since backup
3. ask approval if rollback is destructive or replaces current user changes
4. restore only the files needed
5. verify Codex can restart or parse config afterward