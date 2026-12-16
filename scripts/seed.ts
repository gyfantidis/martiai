import "dotenv/config";
import { sql } from "drizzle-orm";
import { CATALOG } from "../lib/catalog";
import { getDb } from "../lib/db";
import { programs } from "../lib/db/schema";

async function main() {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not set");
  for (const p of CATALOG) {
    await db
      .insert(programs)
      .values({ id: p.id, title: p.title, data: p })
      .onConflictDoUpdate({ target: programs.id, set: { title: p.title, data: p } });
  }
  const [{ count }] = await db.execute<{ count: string }>(sql`select count(*)::text as count from programs`);
  console.log(`Seeded ${CATALOG.length} programs (table now has ${count}).`);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
