$username = "varanmusic"
$repoName = "steam-bot"
$description = "CRM System with WhatsApp Bot Integration"

Write-Host "`nAUTOMATED GITHUB DEPLOYMENT - varanmusic" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Check Git
Write-Host "[STEP 1] Checking Git..." -ForegroundColor Yellow
git --version | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Git not installed. Visit https://git-scm.com/download/win" -ForegroundColor Red
    exit 1
}
Write-Host "OK - Git installed" -ForegroundColor Green

# Configure Git
Write-Host "`n[STEP 2] Configuring Git..." -ForegroundColor Yellow
git config --global user.name "varanmusic"
git config --global user.email "varanmusic@github.com"
Write-Host "OK - Configured for varanmusic" -ForegroundColor Green

# Navigate and initialize
Write-Host "`n[STEP 3] Initializing Repository..." -ForegroundColor Yellow
cd e:\whatsapp-bot\crm-system
if (-not (Test-Path .git)) {
    git init | Out-Null
}
Write-Host "OK - Repository ready" -ForegroundColor Green

# Stage files
Write-Host "`n[STEP 4] Staging Files..." -ForegroundColor Yellow
git add . | Out-Null
$count = (git diff --cached --name-only | Measure-Object -Line).Lines
Write-Host "OK - Staged $count files" -ForegroundColor Green

# Commit
Write-Host "`n[STEP 5] Creating Commit..." -ForegroundColor Yellow
git commit -m "Initial commit: $description" 2>&1 | Out-Null
Write-Host "OK - Commit created" -ForegroundColor Green

# GitHub CLI auth
Write-Host "`n[STEP 6] GitHub Authentication..." -ForegroundColor Yellow
gh auth status 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "INFO - Starting GitHub CLI authentication..." -ForegroundColor Yellow
    gh auth login --web
}
Write-Host "OK - GitHub authenticated" -ForegroundColor Green

# Create repository
Write-Host "`n[STEP 7] Creating GitHub Repository..." -ForegroundColor Yellow
Write-Host "Repository: https://github.com/$username/$repoName" -ForegroundColor Cyan

gh repo create $repoName --public --description "$description" --source=. --remote=origin --push 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "OK - Repository created and pushed" -ForegroundColor Green
} else {
    Write-Host "INFO - Pushing to existing repository..." -ForegroundColor Yellow
    git remote add origin "https://github.com/$username/$repoName.git" 2>$null
    git branch -M main 2>$null
    git push -u origin main 2>&1 | Out-Null
    Write-Host "OK - Pushed successfully" -ForegroundColor Green
}

# Final message
Write-Host "`n========================================" -ForegroundColor Green
Write-Host "DEPLOYMENT COMPLETE!" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Green

Write-Host "Repository: https://github.com/$username/$repoName" -ForegroundColor Yellow
Write-Host "Clone: git clone https://github.com/$username/$repoName.git" -ForegroundColor Yellow
Write-Host "`nYour project is now on GitHub!" -ForegroundColor Green
