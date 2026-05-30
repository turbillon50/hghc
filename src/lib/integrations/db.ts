/**
 * Database seam — Neon PostgreSQL ready.
 *
 * To enable:
 *   1. npm i @neondatabase/serverless   (or drizzle-orm / prisma)
 *   2. import { neon } from "@neondatabase/serverless"
 *   3. export const sql = neon(process.env.DATABASE_URL!)
 *
 * Suggested schema: residents, visits, vehicles, notices, access_logs.
 */
export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL);

export function assertDatabase() {
  if (!isDatabaseConfigured) {
    throw new Error("DATABASE_URL is not set — running on mock data.");
  }
}
