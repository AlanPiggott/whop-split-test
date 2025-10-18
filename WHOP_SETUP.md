# Whop Integration Setup

## ✅ Configuration Complete

Your Whop credentials have been configured and are ready to use!

## Environment Variables

Your `.env` file contains:

```env
WHOP_API_KEY=JyDf0QOVtc02MUOgPl_lNqZB9dSThwVv1if-sYW_gpE
NEXT_PUBLIC_WHOP_APP_ID=app_QK6K0EMNAysH9L
NEXT_PUBLIC_WHOP_AGENT_USER_ID=user_O0VgtqkMeIApD
NEXT_PUBLIC_WHOP_COMPANY_ID=biz_oDCUWFP6GGev7s
```

### Variable Breakdown

| Variable | Type | Description |
|----------|------|-------------|
| `WHOP_API_KEY` | Server-only | Your Whop API key - **NEVER expose to client!** |
| `NEXT_PUBLIC_WHOP_APP_ID` | Public | Your Whop application ID |
| `NEXT_PUBLIC_WHOP_AGENT_USER_ID` | Public | Your Whop agent user ID |
| `NEXT_PUBLIC_WHOP_COMPANY_ID` | Public | Your Whop company/business ID |

> **Note:** Variables prefixed with `NEXT_PUBLIC_` are accessible on both client and server. Variables without this prefix are server-only.

## Usage Examples

### Server-Side (API Routes, Server Components, Server Actions)

```typescript
// Import the Whop SDK (server-side only)
import { whopSdk } from '@/lib/whop-sdk';

// Use in a server component
export default async function ServerComponent() {
  const user = await whopSdk.users.get({ id: 'user_xxx' });
  return <div>{user.name}</div>;
}

// Use in an API route (app/api/example/route.ts)
export async function GET() {
  const companies = await whopSdk.companies.list();
  return Response.json(companies);
}
```

### Client & Server (Access to IDs)

```typescript
// Import the config helper
import { whopConfig } from '@/lib/whop-config';

// Access public Whop IDs (works on both client and server)
console.log(whopConfig.appId);        // app_QK6K0EMNAysH9L
console.log(whopConfig.agentUserId);  // user_O0VgtqkMeIApD
console.log(whopConfig.companyId);    // biz_oDCUWFP6GGev7s

// ⚠️ This will throw an error on the client for security!
console.log(whopConfig.apiKey);       // Error: Cannot access on client side
```

### Validate Configuration at Startup

Add this to your root layout to ensure all env vars are set:

```typescript
// app/layout.tsx
import { validateWhopConfig } from '@/lib/whop-config';

// This will throw an error if any required env vars are missing
if (process.env.NODE_ENV !== 'production') {
  validateWhopConfig();
}

export default function RootLayout({ children }) {
  return <html>{children}</html>;
}
```

## Files Updated

1. **`.env`** - Your actual credentials (git-ignored)
2. **`.env.example`** - Template with placeholder values
3. **`lib/whop-sdk.ts`** - Server-side Whop SDK client
4. **`lib/whop-config.ts`** - Centralized config with all Whop env vars

## Security Best Practices

✅ **DO:**
- Use `WHOP_API_KEY` only in server-side code
- Use `whopSdk` only in server components, API routes, or server actions
- Use `whopConfig` for accessing public IDs

❌ **DON'T:**
- Never import `whopSdk` in client components
- Never expose `WHOP_API_KEY` to the browser
- Never commit your `.env` file to version control

## Next Steps

1. Test the Whop SDK in a server component or API route
2. Install `@whop/iframe` SDK for client-side features
3. Build your Whop integration!

## Documentation

- [Whop API Docs](https://docs.whop.com/sdk/whop-api-client)
- [Whop Developer Dashboard](https://whop.com/dashboard/developer/)
- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)
