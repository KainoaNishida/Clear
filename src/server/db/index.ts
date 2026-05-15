import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

let client: ReturnType<typeof postgres> | undefined;

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required before using the Clear database.");
  }

  client ??= postgres(databaseUrl, {
    prepare: false
  });

  return drizzle(client, { schema });
}

export { schema };
