import "dotenv/config";
import { sql } from "drizzle-orm";
import { CATALOG } from "../lib/catalog";
import { getDb } from "../lib/db";
import { useCases } from "../lib/db/schema";

async function main() {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not set");
  for (const uc of CATALOG) {
    await db
      .insert(useCases)
      .values({ id: uc.id, title: uc.title, data: uc })
      .onConflictDoUpdate({ target: useCases.id, set: { title: uc.title, data: uc } });
  }
  const [{ count }] = await db.execute<{ count: string }>(sql`select count(*)::text as count from use_cases`);
  console.log(`Seeded ${CATALOG.length} use cases (table now has ${count}).`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
