---
name: workspace-organizer
description: Audit and organize OpenClaw workspace files (AGENTS.md, MEMORY.md, daily memory). Use when bootstrap files are too large and get truncated, when memory files have outdated or duplicated content, when workspace structure needs cleanup, or when the user says "整理工作区"、"清理记忆"、"审计文件"、"organize workspace"、"clean up workspace".
---

# Workspace Organizer

Audit, clean, and maintain OpenClaw workspace files to prevent bootstrap truncation and keep memory organized.

## When to Use

- Bootstrap report shows files truncated (`raw X → injected Y, Z% removed`)
- User asks to organize, clean, or audit workspace files
- Periodic maintenance (recommended monthly)

## Trigger: Heartbeat Auto-Detection

Add this check to `HEARTBEAT.md`:

```
## Workspace Health
- Check latest session bootstrap report for truncation warnings
- If any file shows `raw X → injected Y` with significant reduction (>20%), alert user:
  「检测到工作区文件截断，建议执行整理。说「整理工作区」开始。」
- Do NOT auto-execute cleanup, only inform
```

**Detection logic:**
- Read the session startup context for bootstrap injection stats
- If any file has `injected < raw * 0.8` (more than 20% truncated) → alert
- If all files are OK → skip, no action needed

## Core Safety Rules

**These rules are non-negotiable:**

1. **Always backup before editing** — Create `.bak.YYYYMMDD` before any change
2. **Never delete without user confirmation** — Present findings, propose actions, wait for approval
3. **Never assume which version is correct** — When two files conflict, ask user which is authoritative
4. **Work generically** — No hardcoded paths, agent names, or user-specific values in logic

## Workflow

### Phase 1: Diagnosis

1. Check current bootstrap status from the session startup report:
   - Look for truncation warnings (`raw X → injected Y, Z% removed`)
   - Identify which files exceed limits

2. Locate config file: run `openclaw status` or check `~/.openclaw/openclaw.json`
   - Read `agents.defaults.bootstrapMaxChars`
   - Read `agents.defaults.bootstrapTotalMaxChars`
   - See `references/config-guide.md` for modification instructions

3. If files are truncated, fix config first before cleanup

### Phase 2: Content Audit

For each workspace file, check:

| Check | Action |
|-------|--------|
| Version inconsistency | Compare version numbers across files |
| Duplicate content | Same info in AGENTS.md + MEMORY.md + skill files |
| Outdated content | Rules/features that have been superseded |
| Missing content | New rules/features not documented |
| Broken references | Paths/links that no longer exist |

Use `references/audit-template.md` for structured recording.

**Present audit findings to user as a table. Do NOT proceed to cleanup until user confirms.**

### Phase 3: Cleanup (requires user approval)

**For each finding, propose ONE of:**
- ✅ **Update** — Change outdated info to current
- ✅ **Deduplicate** — Replace with reference to authoritative source
- ✅ **Archive** — Mark as implemented/historical, keep reference
- ❌ **Delete** — Only with explicit user approval

**Process:**
```
1. Present: "Found X issues. Proposed actions: [table]"
2. Wait: User confirms/modifies the plan
3. Backup: Create .bak.YYYYMMDD for each file being modified
4. Execute: Apply approved changes
5. Verify: Check results
```

**Reference pattern for deduplication:**
```markdown
# In summary file (AGENTS.md/MEMORY.md):
> 详细文档见 `memory/video-generation-workflow.md`

# In detailed doc (source of truth):
## Phase 1: ...
[complete details]
```

### Phase 4: Verification

After cleanup:
1. Check file sizes are within bootstrap limits
2. Verify no broken references (grep for referenced paths)
3. Run `openclaw gateway restart` if config was changed
4. Confirm next session bootstrap report shows all files OK

## File Size Guidelines

| File | Recommended | Max | Notes |
|------|-------------|-----|-------|
| AGENTS.md | <10,000 chars | 15,000 | Core rules + workflow summary |
| MEMORY.md | <8,000 chars | 15,000 | Index + unique content only |
| Daily memory | Unlimited | - | Raw logs, no limit |

## Key Principles

1. **AGENTS.md = Map, not Manual** — Summary + references, not full details
2. **MEMORY.md = Curated wisdom** — Distilled from daily logs, not copied
3. **Detailed docs = Source of truth** — Full content lives in skill/memory files
4. **No duplication** — Each fact lives in exactly one place
5. **Backup → Confirm → Edit** — Never skip the first two steps
