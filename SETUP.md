# PriceLab Setup Guide

## Installed Dependencies

### Core Dependencies
- `@whop/api` - Whop Server SDK for API calls
- `@whop/iframe` - Whop iFrame SDK for client-side integration
- `zod` - Schema validation
- `axios` - HTTP client
- `date-fns` - Date utilities
- `uuid` - UUID generation
- `dotenv` - Environment variable management

### Database Stack
- `prisma` - Database ORM and migration tool
- `@prisma/client` - Prisma client for database queries
- `pg` - PostgreSQL driver
- `@types/pg` - TypeScript types for PostgreSQL

## Environment Configuration

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Required environment variables:
- `NEXT_PUBLIC_WHOP_APP_ID` - Your Whop application ID (format: `app_xxx`)
- `WHOP_API_KEY` - Your Whop API key (format: `sk_xxx`) - **Server-only!**
- `NEXT_PUBLIC_WHOP_AGENT_USER_ID` - Your Whop agent user ID (format: `user_xxx`)
- `NEXT_PUBLIC_WHOP_COMPANY_ID` - Your Whop company ID (format: `biz_xxx`)
- `NEXT_PUBLIC_APP_URL` - Your application URL (default: `http://localhost:3000`)
- `DATABASE_URL` - PostgreSQL connection string

## Whop SDK Configuration

The Whop API client is configured in `lib/whop-sdk.ts` and can be imported anywhere:

```typescript
import { whopSdk } from '@/lib/whop-sdk';

// Use the SDK
const user = await whopSdk.users.get({ id: userId });
```

The SDK automatically:
- Reads credentials from environment variables
- Throws descriptive errors if credentials are missing
- Provides full TypeScript type safety

## Available Scripts

### Development
- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production
- `pnpm start` - Start production server

### Code Quality
- `pnpm lint` - Run ESLint
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting

### Database (Prisma)
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema changes to database
- `pnpm db:migrate` - Create and run migrations
- `pnpm db:studio` - Open Prisma Studio (database GUI)

## Next Steps

1. Set up your `.env` file with Whop credentials
2. Initialize Prisma schema (`pnpm exec prisma init`)
3. Define your database models in `prisma/schema.prisma`
4. Run `pnpm db:generate` to generate the Prisma client
5. Start building your Whop integration!

## Documentation

- [Whop API Docs](https://docs.whop.com/sdk/whop-api-client)
- [Prisma Docs](https://www.prisma.io/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
