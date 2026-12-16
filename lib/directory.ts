// Loads gyms, coaches and classes: from Postgres when DATABASE_URL is set and seeded, else the mock data.
import { getDb } from "./db";
import { coaches, gymClasses, gyms } from "./db/schema";
import { CLASSES, COACHES, GYMS, type Coach, type Gym, type GymClass } from "./mockData";

export type Directory = {
  gyms: Gym[];
  coaches: Coach[];
  classes: GymClass[];
  source: "db" | "mock";
};

const TTL_MS = 60_000;
const g = globalThis as unknown as { __martiDir?: { at: number; dir: Directory } };

export async function getDirectory(): Promise<Directory> {
  if (g.__martiDir && Date.now() - g.__martiDir.at < TTL_MS) return g.__martiDir.dir;
  let dir: Directory = { gyms: GYMS, coaches: COACHES, classes: CLASSES, source: "mock" };
  const db = getDb();
  if (db) {
    try {
      const [gs, cs, ks] = await Promise.all([db.select().from(gyms), db.select().from(coaches), db.select().from(gymClasses)]);
      if (gs.length && ks.length) {
        dir = { gyms: gs as Gym[], coaches: cs as Coach[], classes: ks as GymClass[], source: "db" };
      }
    } catch (err) {
      console.error("[directory] DB read failed, using mock data:", err);
    }
  }
  g.__martiDir = { at: Date.now(), dir };
  return dir;
}

export function indexDirectory(dir: Directory) {
  const gymById = new Map(dir.gyms.map((x) => [x.id, x]));
  const coachById = new Map(dir.coaches.map((x) => [x.id, x]));
  const classById = new Map(dir.classes.map((x) => [x.id, x]));
  return { gymById, coachById, classById };
}
