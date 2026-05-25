# Shyamsundar Dandapat — Portfolio

## Run locally (easiest)

**Double-click:** `start-dev.bat`

Or in PowerShell:

```powershell
cd "D:\shyam\New folder"
node node_modules\vite\bin\vite.js
```

Open: **http://localhost:5173/**

> If `npm run dev` fails with "scripts disabled", use `start-dev.bat` or `npm.cmd run dev` instead.

---

## Deploy to GitHub Pages

**Live URL:** https://shyam1603.github.io/Shyamsundar-Dandapat/

### Step 1 — Push code

```powershell
cd "D:\shyam\New folder"
git add .
git commit -m "Fix deployment"
git push origin main
```

### Step 2 — Enable Pages (one time)

1. Open: https://github.com/shyam1603/Shyamsundar-Dandapat/settings/pages
2. **Build and deployment → Source:** choose **Deploy from a branch**
3. **Branch:** `gh-pages` → folder **`/ (root)`** → **Save**

### Step 3 — Wait for Actions

1. Open: https://github.com/shyam1603/Shyamsundar-Dandapat/actions
2. Wait until **Deploy to GitHub Pages** shows a green checkmark
3. Visit: https://shyam1603.github.io/Shyamsundar-Dandapat/

### If Actions fails

- **Settings → Actions → General → Workflow permissions** → **Read and write** → Save
- Re-run: **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**

---

## Customize

Edit `src/data/portfolio.js`
