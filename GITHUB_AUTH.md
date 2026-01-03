# GitHub Authentication Setup

GitHub no longer accepts passwords for Git operations. You need to use a **Personal Access Token (PAT)** instead.

## Step 1: Create a Personal Access Token

1. Go to GitHub.com and sign in
2. Click your profile picture (top right) → **Settings**
3. Scroll down and click **Developer settings** (left sidebar)
4. Click **Personal access tokens** → **Tokens (classic)**
5. Click **Generate new token** → **Generate new token (classic)**
6. Give it a name (e.g., "Crypto DApp Deployment")
7. Select expiration (30 days, 60 days, 90 days, or no expiration)
8. Check the **repo** scope (this gives full access to repositories)
9. Click **Generate token** at the bottom
10. **COPY THE TOKEN IMMEDIATELY** - you won't be able to see it again!

## Step 2: Use the Token

When Git asks for credentials:

**Username:** Your GitHub username  
**Password:** Paste the Personal Access Token (NOT your GitHub password)

## Alternative: Use GitHub CLI (Easier)

Install GitHub CLI and authenticate:

1. Download: https://cli.github.com/
2. Install it
3. Run: `gh auth login`
4. Follow the prompts

Then you can use:
```bash
gh repo create YOUR_REPO_NAME --public --source=. --remote=origin --push
```

## Alternative: Use SSH (More Secure)

1. Generate SSH key:
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

2. Add SSH key to GitHub:
   - Copy contents of `~/.ssh/id_ed25519.pub`
   - GitHub → Settings → SSH and GPG keys → New SSH key

3. Change remote URL:
```bash
git remote set-url origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
```



