// Seeds disciplines, gyms, coaches and classes (mock data). Safe to run again: upserts by id.
import "dotenv/config";
import { sql } from "drizzle-orm";
import { CATALOG } from "../lib/catalog";
import { CLASSES, COACHES, GYMS } from "../lib/mockData";
import { getDb } from "../lib/db";
import { coaches, gymClasses, gyms, programs } from "../lib/db/schema";

async function main() {
  const db = getDb();
  if (!db) throw new Error("DATABASE_URL is not set");

  for (const p of CATALOG) {
    await db.insert(programs).values({ id: p.id, title: p.title, data: p })
      .onConflictDoUpdate({ target: programs.id, set: { title: p.title, data: p } });
  }
  for (const g of GYMS) {
    await db.insert(gyms).values(g).onConflictDoUpdate({ target: gyms.id, set: g });
  }
  for (const c of COACHES) {
    await db.insert(coaches).values(c).onConflictDoUpdate({ target: coaches.id, set: c });
  }
  for (const c of CLASSES) {
    await db.insert(gymClasses).values(c).onConflictDoUpdate({ target: gymClasses.id, set: c });
  }

  const [counts] = await db.execute<Record<string, string>>(sql`select
    (select count(*) from programs)::text as programs,
    (select count(*) from gyms)::text as gyms,
    (select count(*) from coaches)::text as coaches,
    (select count(*) from gym_classes)::text as classes`);
  console.log("Seeded:", counts);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
