# Run: cd "d:\shyam\New folder"; .\deploy-github.ps1

$ErrorActionPreference = "Stop"
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")

$RepoOwner = "shyam1603"
$RepoName = "Shyamsundar-Dandapat"
$PagesUrl = "https://$RepoOwner.github.io/$RepoName/"

Set-Location $PSScriptRoot

Write-Host "`n=== Portfolio GitHub Deploy ===" -ForegroundColor Cyan

if (-not (git config user.name)) {
    git config user.name "Shyamsundar Dandapat"
    git config user.email "shyam801se@gmail.com"
}

$hasCommit = git rev-parse HEAD 2>$null
$status = git status --porcelain
if ($status -or -not $hasCommit) {
    git add .
    git branch -M main
    git commit -m "Fix GitHub Pages deployment configuration"
    Write-Host "Committed." -ForegroundColor Green
}

Write-Host "`nLogging into GitHub (browser will open)..." -ForegroundColor Cyan
gh auth login --hostname github.com --git-protocol https --web

$remote = git remote get-url origin 2>$null
if (-not $remote) {
    gh repo create "$RepoOwner/$RepoName" --public --source=. --remote=origin --description "Personal portfolio website"
}
git push -u origin main

Write-Host "`nEnable GitHub Pages (required once):" -ForegroundColor Yellow
Write-Host "  https://github.com/$RepoOwner/$RepoName/settings/pages" -ForegroundColor White
Write-Host "  Source: GitHub Actions" -ForegroundColor White
Write-Host "`nWorkflow permissions:" -ForegroundColor Yellow
Write-Host "  https://github.com/$RepoOwner/$RepoName/settings/actions" -ForegroundColor White
Write-Host "  Read and write permissions" -ForegroundColor White

Write-Host "`nAfter Actions succeeds, site URL:" -ForegroundColor Green
Write-Host "  $PagesUrl" -ForegroundColor White
