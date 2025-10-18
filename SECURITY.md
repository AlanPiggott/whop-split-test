# 🔒 SECURITY - READ THIS FIRST!

## ⚠️ NEVER COMMIT THESE FILES TO GITHUB

The following files contain **SENSITIVE CREDENTIALS** and must **NEVER** be committed:

```
❌ .env
❌ .env.local
❌ .env.production
❌ .env.development
❌ Any file with real API keys, passwords, or tokens
```

### ✅ What's Safe to Commit

```
✅ .env.example (contains only placeholder values)
✅ .gitignore (protects sensitive files)
✅ Documentation files
✅ Source code without hardcoded secrets
```

## 🚨 If You Accidentally Commit Secrets

If you accidentally commit sensitive credentials to GitHub:

1. **IMMEDIATELY ROTATE** all exposed credentials:
   - Generate new Whop API keys at https://whop.com/dashboard/developer/
   - Change any database passwords
   - Rotate any other exposed secrets

2. **Remove from Git History:**
   ```bash
   # Use BFG Repo-Cleaner or git-filter-repo
   # DO NOT use git revert - secrets remain in history!
   ```

3. **Force push the cleaned repository** (if it's your own repo)

4. **Notify your team** about the security incident

## 🛡️ Security Best Practices

### Environment Variables

- ✅ Use `.env` files for local development (git-ignored)
- ✅ Use environment variable providers for production (Vercel, Railway, etc.)
- ✅ Never hardcode secrets in source code
- ✅ Use `NEXT_PUBLIC_` prefix ONLY for non-sensitive client-side vars

### API Keys

Your Whop credentials in `.env`:
```env
WHOP_API_KEY=xxx                    # ⚠️ SERVER-ONLY - Full API access
NEXT_PUBLIC_WHOP_APP_ID=xxx         # Safe for client (public ID)
NEXT_PUBLIC_WHOP_AGENT_USER_ID=xxx  # Safe for client (public ID)
NEXT_PUBLIC_WHOP_COMPANY_ID=xxx     # Safe for client (public ID)
```

**NEVER expose `WHOP_API_KEY` to the browser!**

### Code Review Checklist

Before every commit, verify:

- [ ] No `.env` files are staged
- [ ] No hardcoded credentials in code
- [ ] No commented-out secrets
- [ ] No API keys in console.log statements
- [ ] All secrets use environment variables

### Git Commands to Check

```bash
# Check what files are staged
git status

# See exactly what will be committed
git diff --staged

# Verify .env is ignored
git check-ignore .env

# Should output: .env
```

## 📋 Current Protection Status

Your repository is currently protected with:

✅ `.gitignore` configured to exclude:
- `.env`
- `.env.local`
- `.env*.local`

✅ `.env.example` included (safe placeholder values only)

✅ Whop SDK configured to use environment variables only

## 🔍 Scan for Leaked Secrets

Use these tools to scan for accidentally committed secrets:

- [git-secrets](https://github.com/awslabs/git-secrets)
- [gitleaks](https://github.com/gitleaks/gitleaks)
- [truffleHog](https://github.com/trufflesecurity/truffleHog)

## 📞 Report Security Issues

If you discover a security vulnerability:

1. **DO NOT** create a public GitHub issue
2. Contact the repository owner directly
3. Provide details about the vulnerability
4. Allow time for the issue to be fixed before public disclosure

---

**Remember:** When in doubt, don't commit it! You can always add files later, but you can never truly delete from Git history.
