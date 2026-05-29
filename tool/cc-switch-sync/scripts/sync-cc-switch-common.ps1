# Sync Claude Code plugins/hooks config to CC Switch's shared config snippet
# Usage:
#   powershell -ExecutionPolicy Bypass -File sync-cc-switch-common.ps1          # one-shot sync
#   powershell -ExecutionPolicy Bypass -File sync-cc-switch-common.ps1 --watch  # watch mode (auto-sync on change)

param(
    [switch]$Watch
)

$ErrorActionPreference = "Stop"

$SettingsFile = Join-Path $env:USERPROFILE ".claude\settings.json"
$DbFile = Join-Path $env:USERPROFILE ".cc-switch\cc-switch.db"
$Key = "common_config_claude"

function Sync-Config {
    if (-not (Test-Path $SettingsFile)) {
        Write-Error "Settings file not found: $SettingsFile"
        return $false
    }

    if (-not (Test-Path $DbFile)) {
        Write-Error "CC Switch database not found: $DbFile"
        return $false
    }

    try {
        $settings = Get-Content $SettingsFile -Raw -Encoding UTF8 | ConvertFrom-Json
    } catch {
        Write-Error "Failed to parse settings.json: $_"
        return $false
    }

    # Remove env field (provider-specific, managed by CC Switch)
    $commonConfig = $settings.PSObject.Properties | Where-Object { $_.Name -ne "env" } | ForEach-Object {
        @{ Name = $_.Name; Value = $_.Value }
    }

    if ($commonConfig.Count -eq 0) {
        Write-Error "No non-env config found in settings.json"
        return $false
    }

    # Rebuild JSON without env
    $commonObj = [ordered]@{}
    foreach ($prop in $commonConfig) {
        $commonObj[$prop.Name] = $prop.Value
    }
    $commonJson = $commonObj | ConvertTo-Json -Depth 20 -Compress

    # Write to CC Switch SQLite DB
    try {
        $sqlitePath = (Get-Command sqlite3 -ErrorAction SilentlyContinue).Source
        if (-not $sqlitePath) {
            # Try common Windows install paths
            $candidates = @(
                "$env:USERPROFILE\scoop\apps\sqlite\current\sqlite3.exe",
                "C:\ProgramData\chocolatey\bin\sqlite3.exe",
                "$env:LOCALAPPDATA\Programs\sqlite\sqlite3.exe"
            )
            foreach ($c in $candidates) {
                if (Test-Path $c) { $sqlitePath = $c; break }
            }
            if (-not $sqlitePath) {
                Write-Error "sqlite3 not found. Install via: scoop install sqlite"
                return $false
            }
        }

        # Use temp SQL file to avoid shell escaping issues with JSON content
        $tmpSql = [System.IO.Path]::GetTempFileName()
        $escapedJson = $commonJson -replace "'", "''"
        "INSERT OR REPLACE INTO settings (key, value) VALUES ('$Key', '$escapedJson');" | Set-Content $tmpSql -Encoding ASCII

        # Pipe SQL file content to sqlite3 stdin
        Get-Content $tmpSql -Raw | & $sqlitePath $DbFile 2>&1 | Out-Null
        Remove-Item $tmpSql -Force -ErrorAction SilentlyContinue

        if ($LASTEXITCODE -ne 0) {
            Write-Error "sqlite3 returned exit code $LASTEXITCODE"
            return $false
        }
    } catch {
        Write-Error "Failed to write to CC Switch DB: $_"
        return $false
    }

    # Report
    $fields = $commonObj.Keys | ForEach-Object { "  - $_" }
    Write-Host "Synced to CC Switch: $Key"
    Write-Host ""
    Write-Host "Synced fields:"
    $fields | ForEach-Object { Write-Host $_ }

    return $true
}

if ($Watch) {
    Write-Host "Watching $SettingsFile for changes... (Ctrl+C to stop)"

    $dir = Split-Path $SettingsFile
    $file = Split-Path $SettingsFile -Leaf

    $watcher = New-Object System.IO.FileSystemWatcher
    $watcher.Path = $dir
    $watcher.Filter = $file
    $watcher.NotifyFilter = [System.IO.NotifyFilters]::LastWrite
    $watcher.EnableRaisingEvents = $false

    while ($true) {
        $result = $watcher.WaitForChanged([System.IO.WatcherChangeTypes]::Changed, 5000)
        if (-not $result.TimedOut) {
            Start-Sleep -Milliseconds 500  # debounce
            Write-Host ""
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] settings.json changed, syncing..."
            Sync-Config | Out-Null
        }
    }
} else {
    Sync-Config | Out-Null
}
