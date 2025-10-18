# PriceLab

A Next.js application for price analysis and experimentation.

---

## 🚨 SECURITY WARNING - READ FIRST!

**⚠️ NEVER commit `.env` files to GitHub!**

Your `.env` file contains **SENSITIVE API KEYS** that must remain private.

```bash
# ❌ NEVER commit these files:
.env
.env.local
.env.production

# ✅ Safe to commit:
.env.example
```

**👉 Read [SECURITY.md](./SECURITY.md) before making your first commit!**

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm (`npm install -g pnpm`)
- PostgreSQL database

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env

# Add your Whop credentials to .env
# NEVER commit the .env file!
```

### Development

```bash
# Start development server
pnpm dev

# Open http://localhost:3000
```

## 📚 Documentation

- [SETUP.md](./SETUP.md) - Complete setup guide
- [WHOP_SETUP.md](./WHOP_SETUP.md) - Whop integration guide
- [SECURITY.md](./SECURITY.md) - **READ THIS!** Security best practices

## 🛠️ Available Scripts

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
pnpm format       # Format code with Prettier

# Database (Prisma)
pnpm db:generate  # Generate Prisma client
pnpm db:push      # Push schema to database
pnpm db:migrate   # Run migrations
pnpm db:studio    # Open database GUI
```

## 📦 Tech Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** CSS Modules
- **Database:** PostgreSQL + Prisma
- **Integration:** Whop SDK
- **Code Quality:** ESLint + Prettier

## 🔒 Environment Variables

Required variables (see `.env.example`):

- `WHOP_API_KEY` - Your Whop API key (**server-only!**)
- `NEXT_PUBLIC_WHOP_APP_ID` - Whop app ID
- `NEXT_PUBLIC_WHOP_AGENT_USER_ID` - Whop agent user ID
- `NEXT_PUBLIC_WHOP_COMPANY_ID` - Whop company ID
- `DATABASE_URL` - PostgreSQL connection string

## 📄 License

MIT License - see [LICENSE](./LICENSE)
