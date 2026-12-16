// Saves and loads assessments: Postgres when DATABASE_URL is set, otherwise in memory.
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { assessments } from "./db/schema";
import type { Answers } from "./questions";
import type { Pick } from "./grok";

export type TopItem = { id: string; score: number };
export type Assessment = {
  id: string;
  answers: Answers;
  top5: TopItem[];
  picks: Pick[];
  summary: string;
  source: "grok" | "fallback";
  createdAt: string;
};

const g = globalThis as unknown as { __martiMemory?: Map<string, Assessment> };
const memory = (g.__martiMemory ??= new Map());

export function newId(): string {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

export async function saveAssessment(a: Assessment): Promise<void> {
  const db = getDb();
  if (!db) {
    memory.set(a.id, a);
    return;
  }
  await db.insert(assessments).values({
    id: a.id,
    answers: a.answers,
    top5: a.top5,
    picks: a.picks,
    summary: a.summary,
    source: a.source,
    createdAt: new Date(a.createdAt),
  });
}

export async function getAssessment(id: string): Promise<Assessment | null> {
  const db = getDb();
  if (!db) return memory.get(id) ?? null;
  const rows = await db.select().from(assessments).where(eq(assessments.id, id)).limit(1);
  const r = rows[0];
  if (!r) return null;
  return {
    id: r.id,
    answers: r.answers as Answers,
    top5: r.top5 as TopItem[],
    picks: r.picks as Pick[],
    summary: r.summary,
    source: r.source as Assessment["source"],
    createdAt: r.createdAt.toISOString(),
  };
}
