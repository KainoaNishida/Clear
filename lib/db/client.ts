import { drizzle } from "drizzle-orm/postgres-js";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/lib/db/schema";

type ClearDb = PostgresJsDatabase<typeof schema>;

let cachedDb: ClearDb | null | undefined;

export function getDb(): ClearDb | null {
  if (cachedDb !== undefined) {
    return cachedDb;
  }

  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    cachedDb = null;
    return cachedDb;
  }

  const client = postgres(databaseUrl, { prepare: false });
  cachedDb = drizzle(client, { schema });

  return cachedDb;
}

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
