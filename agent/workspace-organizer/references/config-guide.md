# Bootstrap Config Guide

## Config Location

`~/.openclaw/openclaw.json` → `agents.defaults`

## Key Fields

| Field | Default | Recommended | Description |
|-------|---------|-------------|-------------|
| `bootstrapMaxChars` | 12,000 | 15,000 | Max chars per single workspace file |
| `bootstrapTotalMaxChars` | 60,000 | 60,000 | Max total chars across all files |

## How to Modify

These fields are **protected** — cannot be changed via `config.patch`. Must edit the JSON file directly:

1. Locate config: `~/.openclaw/openclaw.json`
2. Find `agents.defaults` section
3. Add/modify the fields:

```json
{
  "agents": {
    "defaults": {
      "bootstrapMaxChars": 15000,
      "bootstrapTotalMaxChars": 60000
    }
  }
}
```

4. Restart gateway for changes to take effect

## Scope

- `agents.defaults.*` → Global, affects ALL agents
- `agents.list[].*` → Per-agent override (if needed)

## Sizing Guide

| Context Window | bootstrapMaxChars | bootstrapTotalMaxChars |
|---------------|-------------------|----------------------|
| 128K tokens | 12,000 | 60,000 |
| 256K tokens | 15,000 | 80,000 |
| 1M tokens | 20,000 | 100,000 |

Rule of thumb: `bootstrapMaxChars` should be >= largest single file size + 20% buffer.

## How to Check Current Values

Run `openclaw status` or read the config file directly. The session startup report also shows the effective limits:
```
Bootstrap max/file: X chars
Bootstrap max/total: Y chars
```
