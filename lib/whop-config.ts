/**
 * Whop Configuration
 * Centralized access to all Whop-related environment variables
 */

export const whopConfig = {
  /**
   * Whop App ID (client-side accessible)
   * @example "app_QK6K0EMNAysH9L"
   */
  appId: process.env.NEXT_PUBLIC_WHOP_APP_ID!,

  /**
   * Whop Agent User ID (client-side accessible)
   * @example "user_O0VgtqkMeIApD"
   */
  agentUserId: process.env.NEXT_PUBLIC_WHOP_AGENT_USER_ID!,

  /**
   * Whop Company/Business ID (client-side accessible)
   * @example "biz_oDCUWFP6GGev7s"
   */
  companyId: process.env.NEXT_PUBLIC_WHOP_COMPANY_ID!,

  /**
   * Whop API Key (server-side only - never expose to client!)
   * Only accessible in server components, API routes, and server actions
   */
  get apiKey() {
    if (typeof window !== 'undefined') {
      throw new Error(
        'WHOP_API_KEY cannot be accessed on the client side for security reasons'
      );
    }
    return process.env.WHOP_API_KEY!;
  },
} as const;

/**
 * Validate that all required Whop environment variables are set
 * Call this at app startup to ensure configuration is correct
 */
export function validateWhopConfig() {
  const errors: string[] = [];

  if (!process.env.NEXT_PUBLIC_WHOP_APP_ID) {
    errors.push('NEXT_PUBLIC_WHOP_APP_ID is not set');
  }

  if (!process.env.NEXT_PUBLIC_WHOP_AGENT_USER_ID) {
    errors.push('NEXT_PUBLIC_WHOP_AGENT_USER_ID is not set');
  }

  if (!process.env.NEXT_PUBLIC_WHOP_COMPANY_ID) {
    errors.push('NEXT_PUBLIC_WHOP_COMPANY_ID is not set');
  }

  if (typeof window === 'undefined' && !process.env.WHOP_API_KEY) {
    errors.push('WHOP_API_KEY is not set (server-side)');
  }

  if (errors.length > 0) {
    throw new Error(
      `Missing Whop configuration:\n${errors.join('\n')}\n\nPlease check your .env file.`
    );
  }
}
