# Quick Start Guide - Trading Journal Pro

## 5-Minute Setup

### Prerequisites
- A GitHub account
- Node.js and pnpm installed

### Step 1: Create Your Data Repository (2 minutes)
1. Go to https://github.com/new
2. Name it `trading-journal-data`
3. Make it **Private**
4. Click "Create repository"
5. Clone it: `git clone https://github.com/YOUR_USERNAME/trading-journal-data.git`
6. Create the structure:
   ```bash
   cd trading-journal-data
   mkdir -p data/sessions
   ```
7. Create `data/config.json`:
   ```json
   {
     "rules": ["Rule 1", "Rule 2"],
     "sizing": [],
     "patterns": []
   }
   ```
8. Create `data/insights.json`: `[]`
9. Create `data/macro.json`: `[]`
10. Commit and push:
    ```bash
    git add .
    git commit -m "Initial setup"
    git push
    ```

### Step 2: Generate GitHub Token (1 minute)
1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name: `trading-journal-app`
4. **Check `repo` scope**
5. Click "Generate token"
6. **Copy it immediately** (you won't see it again)

### Step 3: Deploy to GitHub Pages (2 minutes)
1. Clone this repository
2. Build: `pnpm run build`
3. Install gh-pages: `pnpm add -D gh-pages`
4. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "pnpm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
5. Deploy: `pnpm run deploy`
6. Go to repository Settings > Pages > Select `gh-pages` branch

### Step 4: First Use (< 1 minute)
1. Open your app at `https://YOUR_USERNAME.github.io/trading-journal/`
2. Click Settings
3. Enter:
   - **GitHub Username:** your username
   - **Repository Name:** `trading-journal-data`
   - **Personal Access Token:** paste your token
4. Click "Connect & Save"
5. You're ready! Click "New Entry" to add your first session

## Common Commands

```bash
# Development
pnpm run dev          # Start dev server at localhost:5173

# Production
pnpm run build        # Build for production
pnpm run deploy       # Deploy to GitHub Pages

# Linting
pnpm run lint         # Check code quality
```

## Troubleshooting

**"Cannot connect to GitHub"**
- Check your token has `repo` scope
- Verify repository name is exact
- Confirm repository is Private

**"Cannot read file"**
- Ensure `data/config.json`, `data/insights.json`, `data/macro.json` exist
- Check `data/sessions/` directory exists

## Next Steps

1. Add your first trading session
2. Customize your core rules in the app
3. Start tracking patterns
4. Review analytics weekly

Happy trading! 📊
