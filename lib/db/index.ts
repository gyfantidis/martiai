import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

type Db = ReturnType<typeof drizzle<typeof schema>>;
const g = globalThis as unknown as { __martiDb?: Db };

/** Returns a Drizzle client, or null when DATABASE_URL is not set. */
export function getDb(): Db | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!g.__martiDb) {
    const client = postgres(url, { max: 5, prepare: false });
    g.__martiDb = drizzle(client, { schema });
  }
  return g.__martiDb;
}
