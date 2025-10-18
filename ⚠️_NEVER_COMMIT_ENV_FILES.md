# ⚠️ CRITICAL SECURITY REMINDER

## NEVER COMMIT THESE FILES TO GITHUB:

```
❌ .env
❌ .env.local
❌ .env.production
❌ .env.development
```

## Your `.env` file contains:

- `WHOP_API_KEY` - Full access to your Whop account
- Database passwords
- Other sensitive credentials

## ✅ What to commit:

- `.env.example` - Template with placeholder values
- All source code (without hardcoded secrets)
- Documentation

## Before EVERY commit:

```bash
# Check what you're about to commit
git status

# Make sure .env is NOT in the list!
# If it is, run: git reset .env
```

---

**👉 Read these files for detailed security guidelines:**

- [SECURITY.md](./SECURITY.md)
- [PRE_COMMIT_CHECKLIST.md](./PRE_COMMIT_CHECKLIST.md)

**Remember: Once committed to GitHub, it's nearly impossible to fully remove secrets from history!**
