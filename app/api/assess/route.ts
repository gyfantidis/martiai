import { NextResponse } from "next/server";
import { cleanAnswers, validateAnswers } from "@/lib/questions";
import { rankOffers } from "@/lib/matching";
import { getDirectory } from "@/lib/directory";
import { recommend } from "@/lib/grok";
import { newId, saveResult } from "@/lib/store";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const invalid = validateAnswers(body?.answers);
  if (invalid) return NextResponse.json({ error: invalid }, { status: 400 });
  const answers = cleanAnswers(body.answers);

  // Rank concrete classes (discipline x gym x time) for this person; Grok chooses 3 of the top 6.
  const candidates = rankOffers(answers, await getDirectory(), 6);
  if (candidates.length < 3) {
    return NextResponse.json({ error: "Δεν βρήκαμε αρκετά τμήματα για αυτές τις απαντήσεις." }, { status: 422 });
  }
  const rec = await recommend(answers, candidates);

  const result = {
    id: newId(),
    answers,
    candidates: candidates.map((o) => ({ id: o.cls.id, score: o.score })),
    picks: rec.picks,
    summary: rec.summary,
    source: rec.source,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveResult(result);
  } catch (err) {
    console.error("[assess] save failed:", err);
    return NextResponse.json({ error: "Δεν μπορέσαμε να αποθηκεύσουμε το αποτέλεσμα. Δοκίμασε ξανά." }, { status: 500 });
  }

  return NextResponse.json({
    ...result,
    model: rec.model,
    ms: rec.ms,
    ...(rec.error ? { grokError: rec.error } : {}),
  });
}
