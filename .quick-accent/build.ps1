$ErrorActionPreference = "Stop"

# Paths
$source = Join-Path $PSScriptRoot ""
$target = Join-Path $PSScriptRoot "../.obsidian/plugins/obsidian-quick-accent"

Write-Host "`n=== Greek Quick Accent Build ===" -ForegroundColor Cyan

# Check folders
if (!(Test-Path $source)) {
    throw "Source folder not found: $source"
}

if (!(Test-Path $target)) {
    throw "Plugin folder not found: $target"
}

# Delete old build
Write-Host "`nDeleting old build..." -ForegroundColor Yellow

Remove-Item "$source/main.js" -Force -ErrorAction SilentlyContinue

# Build
Write-Host "`nBuilding plugin..." -ForegroundColor Cyan

Push-Location $source

try {
    npm run build

    if ($LASTEXITCODE -ne 0) {
        throw "Build failed!"
    }
}
finally {
    Pop-Location
}

# Verify build output
if (!(Test-Path "$source/main.js")) {
    throw "Build did not produce main.js!"
}

# Remove old plugin files
Write-Host "`nRemoving old plugin files..." -ForegroundColor Yellow

Remove-Item "$target/main.js" -Force -ErrorAction SilentlyContinue
Remove-Item "$target/manifest.json" -Force -ErrorAction SilentlyContinue

# Copy new files
Write-Host "`nInstalling plugin..." -ForegroundColor Cyan

Copy-Item "$source/main.js" $target
Copy-Item "$source/manifest.json" $target

Write-Host "`nBuild and installation successful!" -ForegroundColor Green