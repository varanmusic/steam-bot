#!/usr/bin/env powershell
<#
.SYNOPSIS
    Automated GitHub deployment script for steam-bot project
.DESCRIPTION
    This script initializes git, commits all files, and pushes to GitHub
.NOTES
    Requires: Git and GitHub CLI (gh) to be installed
#>

param(
    [string]$RepoName = "steam-bot",
    [string]$Description = "CRM System with WhatsApp Bot Integration",
    [switch]$Public = $true
)

# Color output helper
function Write-Header {
    param([string]$Text)
    Write-Host "`n================================" -ForegroundColor Cyan
    Write-Host $Text -ForegroundColor Cyan
    Write-Host "================================`n" -ForegroundColor Cyan
}

function Write-Success {
    param([string]$Text)
    Write-Host "✅ $Text" -ForegroundColor Green
}

function Write-Error {
    param([string]$Text)
    Write-Host "❌ $Text" -ForegroundColor Red
}

function Write-Info {
    param([string]$Text)
    Write-Host "ℹ️  $Text" -ForegroundColor Yellow
}

# Main deployment process
Write-Header "GitHub Automated Deployment - steam-bot"

# Check prerequisites
Write-Info "Checking prerequisites..."
$gitExists = git --version 2>$null
$ghExists = gh --version 2>$null

if (-not $gitExists) {
    Write-Error "Git is not installed. Please install Git from: https://git-scm.com/download/win"
    exit 1
}
Write-Success "Git is installed"

if (-not $ghExists) {
    Write-Error "GitHub CLI (gh) is not installed. Please install from: https://cli.github.com/"
    exit 1
}
Write-Success "GitHub CLI is installed"

# Initialize repository
Write-Header "Step 1: Initialize Git Repository"
if (Test-Path .git) {
    Write-Info "Repository already initialized"
} else {
    git init
    Write-Success "Repository initialized"
}

# Configure git
Write-Header "Step 2: Configure Git"
$userName = git config user.name 2>$null
$userEmail = git config user.email 2>$null

if (-not $userName) {
    Write-Info "Git user not configured. Enter your details:"
    $userName = Read-Host "Enter your name"
    git config user.name "$userName"
}
Write-Success "Git user: $userName"

if (-not $userEmail) {
    $userEmail = Read-Host "Enter your email"
    git config user.email "$userEmail"
}
Write-Success "Git email: $userEmail"

# Add files
Write-Header "Step 3: Stage Files"
git add .
$stagedFiles = git diff --cached --name-only | Measure-Object -Line
Write-Success "Staged $($stagedFiles.Lines) files for commit"

# Show what will be committed
Write-Info "Files to be committed:"
git diff --cached --name-only | Select-Object -First 10 | ForEach-Object { Write-Host "  - $_" }
if ($stagedFiles.Lines -gt 10) {
    Write-Host "  ... and $($stagedFiles.Lines - 10) more files"
}

# Create initial commit
Write-Header "Step 4: Create Initial Commit"
$commitMessage = "Initial commit: $Description"
git commit -m "$commitMessage"
Write-Success "Commit created: $commitMessage"

# GitHub authentication check
Write-Header "Step 5: GitHub Authentication"
gh auth status 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Info "Not authenticated with GitHub. Starting authentication..."
    gh auth login --web
}
Write-Success "GitHub authenticated"

# Create GitHub repository
Write-Header "Step 6: Create GitHub Repository"
Write-Info "Creating public repository: $RepoName"

$visibility = if ($Public) { "public" } else { "private" }
gh repo create $RepoName --$visibility --description "$Description" --source=. --remote=origin --push

if ($LASTEXITCODE -eq 0) {
    Write-Success "Repository created and pushed successfully!"
    Write-Header "Deployment Complete ✅"
    Write-Info "Repository URL:"
    gh repo view $RepoName --json url -q .url
} else {
    Write-Error "Failed to create repository"
    exit 1
}

# Get authenticated user
Write-Info "Getting repository information..."
$repoInfo = gh repo view --json nameWithOwner -q .nameWithOwner
Write-Success "Repository: https://github.com/$repoInfo"

Write-Header "Next Steps"
Write-Host "1. Clone the repository:"
Write-Host "   git clone https://github.com/$repoInfo.git"
Write-Host ""
Write-Host "2. Make changes and push:"
Write-Host "   git add ."
Write-Host "   git commit -m 'Your message'"
Write-Host "   git push origin main"
Write-Host ""
Write-Host "3. View on GitHub:"
Write-Host "   https://github.com/$repoInfo"
