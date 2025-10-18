# ✅ Pre-Commit Security Checklist

**Run this checklist BEFORE every commit!**

## 🔍 Quick Security Check

```bash
# 1. Check what files are staged
git status

# 2. Verify .env is NOT in the list
#    If you see .env, run: git reset .env

# 3. Review exactly what will be committed
git diff --staged

# 4. Verify .env is properly ignored
git check-ignore .env
# ✅ Should output: .env
```

## ⚠️ Files That Must NEVER Be Committed

```
❌ .env
❌ .env.local
❌ .env.production
❌ .env.development
❌ .env*.local
❌ Any file with real credentials
```

## ✅ Checklist Before Commit

- [ ] No `.env` files are staged (`git status`)
- [ ] No API keys in source code
- [ ] No passwords in source code
- [ ] No tokens in comments
- [ ] No credentials in console.log statements
- [ ] All secrets use environment variables
- [ ] Reviewed changes with `git diff --staged`

## 🚨 If You Accidentally Stage .env

```bash
# Remove from staging area
git reset .env

# OR remove all files and re-add selectively
git reset
git add <specific-files>
```

## 🔒 What's Currently Protected

Your `.gitignore` currently blocks:

- `.env`
- `.env.local`
- `.env*.local`

But **ONLY** if they were never committed before!

## 📋 Safe to Commit

✅ `.env.example` (contains only placeholders)
✅ Source code without hardcoded secrets
✅ Documentation files
✅ Configuration files (without secrets)

---

**When in doubt, DON'T COMMIT IT!**

You can always add files later, but you can never fully remove them from Git history.

Read [SECURITY.md](./SECURITY.md) for more information.
