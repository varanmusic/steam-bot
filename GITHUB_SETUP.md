# GitHub Push Setup Guide

## Option 1: Automated Setup (Using PowerShell)

### Step 1: Install Git
```powershell
# Download and install Git
Invoke-WebRequest -Uri "https://github.com/git-for-windows/git/releases/download/v2.52.0.windows.1/Git-2.52.0-64-bit.exe" -OutFile "$env:TEMP\git-installer.exe"
& "$env:TEMP\git-installer.exe"
# Follow the installation wizard
```

### Step 2: Install GitHub CLI
```powershell
# Using chocolatey (if installed)
choco install github-cli -y

# Or download directly from:
# https://github.com/cli/cli/releases
```

### Step 3: Run Automated Push Script
Once Git is installed, run the push script from the project root:

```powershell
cd e:\whatsapp-bot\crm-system
.\deploy-to-github.ps1
```

---

## Option 2: Manual Setup (Commands to run after Git installation)

```powershell
# Navigate to project root
cd e:\whatsapp-bot\crm-system

# Initialize git repository
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: CRM System with WhatsApp Bot Integration"

# Create repository on GitHub
gh repo create steam-bot --public --source=. --remote=origin --push
```

---

## What Gets Excluded from GitHub?

The following files/folders will be automatically excluded:
- `backend/venv/` - Python virtual environment
- `backend/db.sqlite3` - Local database
- `frontend/node_modules/` - Node dependencies
- `.env` files - Environment variables
- `__pycache__/` - Python cache
- `*.log` - Log files
- `build/`, `dist/` - Build artifacts

---

## After Push

Your repository will be available at:
```
https://github.com/YOUR_USERNAME/steam-bot
```

Clone it later with:
```powershell
git clone https://github.com/YOUR_USERNAME/steam-bot.git
cd steam-bot
```
