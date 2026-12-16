import { NextResponse } from "next/server";
import { cleanAnswers, validateAnswers } from "@/lib/questions";
import { topN } from "@/lib/scoring";
import { recommend } from "@/lib/grok";
import { newId, saveAssessment } from "@/lib/store";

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

  // Scoring ranks all use cases; Grok chooses 3 of the top 7.
  const candidates = topN(answers, 7);
  const rec = await recommend(answers, candidates);

  const assessment = {
    id: newId(),
    answers,
    top5: candidates.map((s) => ({ id: s.useCase.id, score: s.score })), // column name kept; holds the top 7
    picks: rec.picks,
    summary: rec.summary,
    source: rec.source,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveAssessment(assessment);
  } catch (err) {
    console.error("[assess] save failed:", err);
    return NextResponse.json({ error: "Δεν μπορέσαμε να αποθηκεύσουμε το αποτέλεσμα. Δοκίμασε ξανά." }, { status: 500 });
  }

  return NextResponse.json({
    ...assessment,
    model: rec.model,
    ms: rec.ms,
    ...(rec.error ? { grokError: rec.error } : {}),
  });
}
