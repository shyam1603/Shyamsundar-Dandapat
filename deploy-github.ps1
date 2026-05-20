# Run this script in PowerShell from the project folder:
#   cd "d:\shyam\New folder"
#   .\deploy-github.ps1

$ErrorActionPreference = "Stop"
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

Set-Location $PSScriptRoot

Write-Host "`n=== Portfolio GitHub Deploy ===" -ForegroundColor Cyan

# 1. Git identity (local to this repo only)
if (-not (git config user.name)) {
    git config user.name "Shyamsundar Dandapat"
    git config user.email "shyam801se@gmail.com"
    Write-Host "Set local git name/email." -ForegroundColor Green
}

# 2. Commit if needed
$status = git status --porcelain
if ($status -or -not (git rev-parse HEAD 2>$null)) {
    git add .
    git branch -M main
    git commit -m "Add portfolio website with GitHub Pages deployment"
    Write-Host "Committed." -ForegroundColor Green
} else {
    Write-Host "Already committed." -ForegroundColor Yellow
}

# 3. GitHub login
Write-Host "`nLogging into GitHub (browser will open)..." -ForegroundColor Cyan
gh auth login --hostname github.com --git-protocol https --web

# 4. Create repo and push (skip if remote exists)
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host "`nCreating public repo: shyamsundar/portfolio" -ForegroundColor Cyan
    gh repo create portfolio --public --source=. --remote=origin --description "Personal portfolio website"
    git push -u origin main
} else {
    Write-Host "`nRemote exists. Pushing to origin/main..." -ForegroundColor Cyan
    git push -u origin main
}

# 5. Enable GitHub Pages (GitHub Actions source)
Write-Host "`nEnabling GitHub Pages..." -ForegroundColor Cyan
gh api repos/shyamsundar/portfolio/pages -X POST -f build_type=workflow 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "If Pages setup fails, do this manually:" -ForegroundColor Yellow
    Write-Host "  GitHub repo -> Settings -> Pages -> Source: GitHub Actions" -ForegroundColor Yellow
}

Write-Host "`nDone! Site will be live at:" -ForegroundColor Green
Write-Host "  https://shyamsundar.github.io/portfolio/" -ForegroundColor White
Write-Host "`nWait 2-3 minutes for the Actions workflow to finish (Actions tab)." -ForegroundColor Cyan
