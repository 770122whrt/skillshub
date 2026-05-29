#!/bin/bash
# CC Switch Common Config Sync - One-click installer
# Installs scripts and registers Claude Code PostToolUse hook

set -e

SCRIPTS_DIR="$HOME/.claude/scripts"
SETTINGS_FILE="$HOME/.claude/settings.json"

echo "=== CC Switch Common Config Sync Installer ==="
echo ""

# Check dependencies
for cmd in jq sqlite3; do
  if ! command -v "$cmd" &>/dev/null; then
    echo "Error: $cmd is required but not installed."
    echo "  macOS:  brew install $cmd"
    echo "  Ubuntu: sudo apt install $cmd"
    exit 1
  fi
done

# Check CC Switch database
if [ ! -f "$HOME/.cc-switch/cc-switch.db" ]; then
  echo "Warning: CC Switch database not found at ~/.cc-switch/cc-switch.db"
  echo "  Make sure CC Switch is installed and has been launched at least once."
  echo ""
fi

# Check Claude Code settings
if [ ! -f "$SETTINGS_FILE" ]; then
  echo "Error: $SETTINGS_FILE not found. Is Claude Code installed?"
  exit 1
fi

# Create scripts directory
mkdir -p "$SCRIPTS_DIR"

# Copy scripts
cp "$(dirname "$0")/scripts/sync-cc-switch-common.sh" "$SCRIPTS_DIR/"
cp "$(dirname "$0")/scripts/post-install-sync.sh" "$SCRIPTS_DIR/"
chmod +x "$SCRIPTS_DIR/sync-cc-switch-common.sh"
chmod +x "$SCRIPTS_DIR/post-install-sync.sh"
echo "Scripts installed to $SCRIPTS_DIR/"

# Add PostToolUse hook to settings.json
# Check if hook already exists
if jq -e '.hooks.PostToolUse[]?.hooks[]?.command | select(contains("post-install-sync"))' "$SETTINGS_FILE" &>/dev/null; then
  echo "PostToolUse hook already exists, skipping."
else
  # Add PostToolUse hook
  jq '.hooks.PostToolUse = (.hooks.PostToolUse // []) + [{
    "matcher": "Bash",
    "hooks": [{
      "type": "command",
      "command": "bash ~/.claude/scripts/post-install-sync.sh"
    }]
  }]' "$SETTINGS_FILE" > "$SETTINGS_FILE.tmp" && mv "$SETTINGS_FILE.tmp" "$SETTINGS_FILE"
  echo "PostToolUse hook added to settings.json"
fi

echo ""
echo "=== Installation complete ==="
echo ""
echo "Usage:"
echo "  Manual sync:   bash ~/.claude/scripts/sync-cc-switch-common.sh"
echo "  Auto sync:     Happens automatically after 'npx skills add' or 'claude plugin install'"
echo ""
echo "Restart Claude Code for the hook to take effect."
