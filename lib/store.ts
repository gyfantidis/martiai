// Saves and loads quiz results and trial bookings: Postgres when DATABASE_URL is set, otherwise in memory.
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { leads, quizResults } from "./db/schema";
import type { Answers } from "./questions";
import type { Pick } from "./grok";

export type Candidate = { id: string; score: number };
export type QuizResult = {
  id: string;
  answers: Answers;
  candidates: Candidate[];
  picks: Pick[];
  summary: string;
  source: "grok" | "fallback";
  createdAt: string;
};
export type Lead = {
  id: string;
  resultId?: string;
  programId: string;
  gymId?: string;
  classId?: string;
  name: string;
  phone: string;
  preferredTime?: string;
  createdAt: string;
};

const g = globalThis as unknown as { __martiResults?: Map<string, QuizResult>; __martiLeads?: Lead[] };
const memResults = (g.__martiResults ??= new Map());
const memLeads = (g.__martiLeads ??= []);

export function newId(): string {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

export async function saveResult(r: QuizResult): Promise<void> {
  const db = getDb();
  if (!db) {
    memResults.set(r.id, r);
    return;
  }
  await db.insert(quizResults).values({ ...r, createdAt: new Date(r.createdAt) });
}

export async function getResult(id: string): Promise<QuizResult | null> {
  const db = getDb();
  if (!db) return memResults.get(id) ?? null;
  const [r] = await db.select().from(quizResults).where(eq(quizResults.id, id)).limit(1);
  if (!r) return null;
  return {
    id: r.id,
    answers: r.answers as Answers,
    candidates: r.candidates as Candidate[],
    picks: r.picks as Pick[],
    summary: r.summary,
    source: r.source as QuizResult["source"],
    createdAt: r.createdAt.toISOString(),
  };
}

export async function saveLead(l: Lead): Promise<void> {
  const db = getDb();
  if (!db) {
    memLeads.push(l);
    return;
  }
  await db.insert(leads).values({ ...l, createdAt: new Date(l.createdAt) });
}
