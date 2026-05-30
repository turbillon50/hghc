/**
 * Authentication seam — Clerk-ready.
 *
 * To enable:
 *   1. npm i @clerk/nextjs
 *   2. Wrap the root layout in <ClerkProvider>
 *   3. Add middleware.ts with clerkMiddleware()
 *   4. Replace getCurrentUser() below with Clerk's auth()/currentUser().
 */
import { resident } from "@/lib/mock-data";
import type { Resident } from "@/lib/types";

export const isAuthConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
);

export async function getCurrentUser(): Promise<Resident> {
  // Mock session. Swap for: const user = await currentUser();
  return resident;
}
