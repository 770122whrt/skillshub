#!/bin/bash
# PostToolUse hook: auto-sync settings.json to CC Switch when it changes
# Works by comparing settings.json mtime against a stored timestamp

SETTINGS="$HOME/.claude/settings.json"
MARKER="$HOME/.claude/scripts/.last-sync-hash"

# Get settings.json content hash (cross-platform)
if [ ! -f "$SETTINGS" ]; then
  exit 0
fi

# sha256sum: Linux/Git-Bash, shasum -a 256: macOS
if command -v sha256sum &>/dev/null; then
  HASH=$(sha256sum "$SETTINGS" | cut -d' ' -f1)
elif command -v shasum &>/dev/null; then
  HASH=$(shasum -a 256 "$SETTINGS" | cut -d' ' -f1)
else
  exit 0
fi

# Read last sync hash
LAST_HASH=""
if [ -f "$MARKER" ]; then
  LAST_HASH=$(cat "$MARKER" 2>/dev/null || echo "")
fi

# Compare: only sync if content actually changed
if [ "$HASH" = "$LAST_HASH" ] 2>/dev/null; then
  exit 0
fi

# settings.json changed — run sync
if command -v powershell.exe &>/dev/null; then
  powershell.exe -ExecutionPolicy Bypass -File "$HOME/.claude/scripts/sync-cc-switch-common.ps1" 2>> "${CLAUDE_PROJECT_DIR:-.}/.remember/logs/hook-errors.log"
elif command -v pwsh &>/dev/null; then
  pwsh -ExecutionPolicy Bypass -File "$HOME/.claude/scripts/sync-cc-switch-common.ps1" 2>> "${CLAUDE_PROJECT_DIR:-.}/.remember/logs/hook-errors.log"
elif [ -f "$HOME/.claude/scripts/sync-cc-switch-common.sh" ]; then
  bash "$HOME/.claude/scripts/sync-cc-switch-common.sh" 2>> "${CLAUDE_PROJECT_DIR:-.}/.remember/logs/hook-errors.log"
fi

# Update marker with current hash
echo "$HASH" > "$MARKER"
