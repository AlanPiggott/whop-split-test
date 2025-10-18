/**
 * Example usage of the Whop SDK
 * This demonstrates how to import and use the whopSdk client
 */

import { whopSdk } from '@/lib/whop-sdk';
import { whopConfig } from '@/lib/whop-config';

/**
 * Example function showing how to use the Whop SDK
 * This is a placeholder - implement your actual Whop API calls here
 */
export async function getWhopUser(userId: string) {
  // Example: Fetch user from Whop
  // const user = await whopSdk.users.get({ id: userId });
  // return user;

  // Access Whop configuration
  console.log('Whop App ID:', whopConfig.appId);
  console.log('Whop Company ID:', whopConfig.companyId);
  console.log('Whop Agent User ID:', whopConfig.agentUserId);

  // For now, just return the SDK to demonstrate it's accessible
  return { sdk: whopSdk, userId };
}
