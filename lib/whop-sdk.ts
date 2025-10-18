import { WhopServerSdk } from '@whop/api';

/**
 * Environment variable validation
 * Throws if required Whop credentials are missing
 */
function getWhopConfig() {
  const appId = process.env.NEXT_PUBLIC_WHOP_APP_ID;
  const apiKey = process.env.WHOP_API_KEY;

  if (!appId) {
    throw new Error(
      'NEXT_PUBLIC_WHOP_APP_ID is not defined in environment variables. ' +
        'Please add it to your .env file.'
    );
  }

  if (!apiKey) {
    throw new Error(
      'WHOP_API_KEY is not defined in environment variables. ' +
        'Please add it to your .env file.'
    );
  }

  return { appId, apiKey };
}

/**
 * Whop Server SDK Client
 * Configured with app credentials from environment variables
 * @see https://docs.whop.com/sdk/whop-api-client
 */
export const whopSdk = WhopServerSdk({
  appId: getWhopConfig().appId,
  appApiKey: getWhopConfig().apiKey,
});
