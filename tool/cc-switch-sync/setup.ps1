# CC Switch Common Config Sync - Windows Installer
# Installs scripts and registers Claude Code PostToolUse hook

$ErrorActionPreference = "Stop"

$ScriptsDir = Join-Path $env:USERPROFILE ".claude\scripts"
$SettingsFile = Join-Path $env:USERPROFILE ".claude\settings.json"
$SrcDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "=== CC Switch Common Config Sync Installer ==="
Write-Host ""

# Check dependencies
$sqlite = Get-Command sqlite3 -ErrorAction SilentlyContinue
if (-not $sqlite) {
    # Check common paths
    $candidates = @(
        "$env:USERPROFILE\scoop\apps\sqlite\current\sqlite3.exe",
        "C:\ProgramData\chocolatey\bin\sqlite3.exe"
    )
    $found = $false
    foreach ($c in $candidates) {
        if (Test-Path $c) { $found = $true; break }
    }
    if (-not $found) {
        Write-Host "Warning: sqlite3 not found in PATH." -ForegroundColor Yellow
        Write-Host "  Install via: scoop install sqlite" -ForegroundColor Yellow
        Write-Host ""
    }
}

# Check CC Switch DB
$DbFile = Join-Path $env:USERPROFILE ".cc-switch\cc-switch.db"
if (-not (Test-Path $DbFile)) {
    Write-Host "Warning: CC Switch database not found at $DbFile" -ForegroundColor Yellow
    Write-Host "  Make sure CC Switch is installed and has been launched at least once." -ForegroundColor Yellow
    Write-Host ""
}

# Check settings.json
if (-not (Test-Path $SettingsFile)) {
    Write-Error "settings.json not found at $SettingsFile. Is Claude Code installed?"
    exit 1
}

# Create scripts directory
if (-not (Test-Path $ScriptsDir)) {
    New-Item -ItemType Directory -Path $ScriptsDir -Force | Out-Null
}

# Copy scripts
Copy-Item (Join-Path $SrcDir "scripts\sync-cc-switch-common.ps1") $ScriptsDir -Force
Copy-Item (Join-Path $SrcDir "scripts\post-install-sync.sh") $ScriptsDir -Force
Write-Host "Scripts installed to $ScriptsDir"

# Add PostToolUse hook to settings.json
try {
    $settings = Get-Content $SettingsFile -Raw -Encoding UTF8 | ConvertFrom-Json
} catch {
    Write-Error "Failed to parse settings.json: $_"
    exit 1
}

# Ensure hooks structure exists
if (-not $settings.hooks) {
    $settings | Add-Member -NotePropertyName "hooks" -NotePropertyValue @{} -Force
}
if (-not $settings.hooks.PostToolUse) {
    $settings.hooks | Add-Member -NotePropertyName "PostToolUse" -NotePropertyValue @() -Force
}

# Check if hook already exists
$hookCmd = "post-install-sync"
$exists = $false
foreach ($entry in $settings.hooks.PostToolUse) {
    if ($entry.hooks) {
        foreach ($h in $entry.hooks) {
            if ($h.command -and $h.command -match $hookCmd) {
                $exists = $true
                break
            }
        }
    }
}

if ($exists) {
    Write-Host "PostToolUse hook already exists, skipping." -ForegroundColor Yellow
} else {
    $hookPath = Join-Path $ScriptsDir "post-install-sync.sh" -Replace '\\', '/'
    $newHook = @{
        matcher = "Bash"
        hooks = @(
            @{
                type = "command"
                command = "bash $HOME/.claude/scripts/post-install-sync.sh"
            }
        )
    }
    $settings.hooks.PostToolUse += $newHook

    $settings | ConvertTo-Json -Depth 20 | Set-Content $SettingsFile -Encoding UTF8
    Write-Host "PostToolUse hook added to settings.json"
}

Write-Host ""
Write-Host "=== Installation complete ===" -ForegroundColor Green
Write-Host ""
Write-Host "Usage:"
Write-Host "  Manual sync:     powershell -ExecutionPolicy Bypass -File ~/.claude/scripts/sync-cc-switch-common.ps1"
Write-Host "  Watch mode:      powershell -ExecutionPolicy Bypass -File ~/.claude/scripts/sync-cc-switch-common.ps1 -Watch"
Write-Host "  Auto sync:       Happens automatically after 'npx skills add' or 'claude plugin install'"
Write-Host ""
Write-Host "Restart Claude Code for the hook to take effect."
