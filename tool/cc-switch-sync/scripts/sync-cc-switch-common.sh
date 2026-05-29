#!/bin/bash
# Sync Claude Code plugins/hooks config to CC Switch's shared config snippet
# This ensures plugin configs survive provider switching in CC Switch

set -e

SETTINGS_FILE="$HOME/.claude/settings.json"
DB_FILE="$HOME/.cc-switch/cc-switch.db"
KEY="common_config_claude"

if [ ! -f "$SETTINGS_FILE" ]; then
  echo "Error: $SETTINGS_FILE not found"
  exit 1
fi

if [ ! -f "$DB_FILE" ]; then
  echo "Error: CC Switch database not found at $DB_FILE"
  exit 1
fi

# Extract non-env fields from settings.json
COMMON_CONFIG=$(jq 'del(.env)' "$SETTINGS_FILE")

if [ -z "$COMMON_CONFIG" ] || [ "$COMMON_CONFIG" = "{}" ]; then
  echo "Error: No non-env config found in settings.json"
  exit 1
fi

# Write to CC Switch database (upsert)
COMMON_CONFIG_ESCAPED=$(echo "$COMMON_CONFIG" | jq -c '.' | sed "s/'/''/g")

sqlite3 "$DB_FILE" <<EOF
INSERT OR REPLACE INTO settings (key, value) VALUES ('$KEY', '$COMMON_CONFIG_ESCAPED');
EOF

echo "Synced to CC Switch: $KEY"
echo ""
echo "Synced fields:"
echo "$COMMON_CONFIG" | jq -r 'keys[]' | sed 's/^/  - /'
