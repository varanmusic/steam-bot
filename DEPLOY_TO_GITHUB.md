# 🚀 Deploy steam-bot to GitHub - Automated Setup

## Quick Start (Recommended)

### 1️⃣ Install Prerequisites

**Git:**
```powershell
winget install Git.Git
# or download from: https://git-scm.com/download/win
```

**GitHub CLI (optional but recommended):**
```powershell
winget install GitHub.cli
# or download from: https://cli.github.com/
```

### 2️⃣ Run Deployment Script

**Option A: Using Batch File (Recommended for Windows)**
```cmd
cd e:\whatsapp-bot\crm-system
deploy-to-github.bat
```

**Option B: Using PowerShell**
```powershell
cd e:\whatsapp-bot\crm-system
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process -Force
.\deploy-to-github.ps1
```

---

## What the Script Does

✅ Initializes Git repository  
✅ Configures Git user (name and email)  
✅ Stages all project files  
✅ Creates initial commit  
✅ Authenticates with GitHub  
✅ Creates public repository named `steam-bot`  
✅ Pushes code to GitHub  
✅ Displays repository URL  

---

## Manual Setup (If Scripts Don't Work)

### Step 1: Initialize Repository
```powershell
cd e:\whatsapp-bot\crm-system
git init
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### Step 2: Stage and Commit
```powershell
git add .
git commit -m "Initial commit: CRM System with WhatsApp Bot Integration"
```

### Step 3: Create Repository on GitHub

**Using GitHub CLI:**
```powershell
gh repo create steam-bot --public --description "CRM System with WhatsApp Bot Integration" --source=. --remote=origin --push
```

**Using Web Browser:**
1. Go to https://github.com/new
2. Name: `steam-bot`
3. Description: `CRM System with WhatsApp Bot Integration`
4. Select **Public**
5. Click **Create repository**
6. Then run:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/steam-bot.git
git branch -M main
git push -u origin main
```

---

## Result

After successful deployment, your repository will be available at:
```
https://github.com/YOUR_USERNAME/steam-bot
```

### Share Your Project
1. **Copy repository URL** from GitHub
2. **Share with others** - they can clone with:
```powershell
git clone https://github.com/YOUR_USERNAME/steam-bot.git
cd steam-bot
```

---

## Project Structure Pushed to GitHub

```
steam-bot/
├── backend/              # Django CRM API
│   ├── apps/
│   ├── crm_project/
│   ├── manage.py
│   └── requirements.txt
├── frontend/            # React CRM UI
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
├── chrome-win64/        # Chrome for WhatsApp Web
├── .gitignore
├── README.md
└── docker-compose.yml
```

---

## Ignored Files (Won't be Pushed)

❌ `backend/venv/` - Virtual environment  
❌ `backend/db.sqlite3` - Local database  
❌ `frontend/node_modules/` - NPM dependencies  
❌ `.env` files - Sensitive environment variables  
❌ `__pycache__/` - Python cache  
❌ `*.log` - Log files  

---

## Troubleshooting

### "Git command not found"
→ Install Git from https://git-scm.com/download/win

### "GitHub CLI not found"
→ Install from https://cli.github.com/ (optional)

### "Authentication failed"
→ Run `gh auth login` or go to https://github.com/settings/tokens to create a token

### "Repository already exists"
→ Choose a different name in the script or delete the existing repo on GitHub first

---

## Maintenance

### Push Updates
```powershell
git add .
git commit -m "Your update description"
git push origin main
```

### Create a New Branch
```powershell
git checkout -b feature/new-feature
# Make changes
git add .
git commit -m "Add new feature"
git push origin feature/new-feature
```

---

## Need Help?

- **Git Help**: https://git-scm.com/doc
- **GitHub Help**: https://docs.github.com/
- **GitHub CLI Help**: https://cli.github.com/manual

---

**Repository:** steam-bot  
**Visibility:** Public  
**License:** MIT (Recommended)
