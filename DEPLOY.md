# Deploy to GitHub

Follow these steps to deploy your DApp to GitHub:

## Step 1: Install Git (if not already installed)

If Git is not installed on your system:
1. Download Git from: https://git-scm.com/download/win
2. Install it with default settings
3. Restart your terminal/IDE after installation

## Step 2: Initialize Git Repository

Open a terminal in your project directory and run:

```bash
git init
git add .
git commit -m "Initial commit: Crypto DApp with wallet integration and coin charts"
```

## Step 3: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (e.g., `crypto-dapp`)
3. **DO NOT** initialize it with README, .gitignore, or license (we already have these)
4. Copy the repository URL

## Step 4: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

**IMPORTANT: Authentication**
- GitHub no longer accepts passwords for Git operations
- When prompted for credentials:
  - **Username:** Your GitHub username
  - **Password:** Use a Personal Access Token (PAT) - see GITHUB_AUTH.md for instructions
- Or use GitHub CLI: `gh auth login` then `gh repo create`

## Step 5: Enable GitHub Pages

### Option A: Using GitHub Actions (Recommended - Already Configured)

The repository includes a GitHub Actions workflow that automatically deploys to GitHub Pages.

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. Click on **Pages** in the left sidebar
4. Under "Source", select **GitHub Actions**
5. The workflow will automatically deploy when you push to the `main` branch

### Option B: Using gh-pages branch

Alternatively, you can use the gh-pages branch method:

```bash
npm install --save-dev gh-pages
```

Then add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Run: `npm run deploy`

## Step 6: Access Your Deployed DApp

After deployment, your DApp will be available at:
`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

Note: It may take a few minutes for the first deployment to complete.

## Troubleshooting

- If you get authentication errors, you may need to set up a Personal Access Token
- Make sure GitHub Actions are enabled in your repository settings
- Check the Actions tab in your GitHub repository to see deployment status

