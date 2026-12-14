import { neon } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export type Database = NeonHttpDatabase<typeof schema>;

let _db: Database | null = null;

function createDb(): Database {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured");
  }
  const client = neon(url);
  return drizzle(client, { schema });
}

/**
 * Lazy-initialized Drizzle database accessor.
 * Avoids build-time crashes when DATABASE_URL is absent and avoids JS Proxy wrappers
 * that interfere with Better Auth Drizzle adapter introspection.
 */
export function getDb(): Database {
  if (!_db) {
    _db = createDb();
  }
  return _db;
}
