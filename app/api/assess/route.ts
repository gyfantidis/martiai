import { NextResponse } from "next/server";
import { validateAnswers, type Answers } from "@/lib/questions";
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

  const answers = body?.answers;
  const invalid = validateAnswers(answers);
  if (invalid) return NextResponse.json({ error: invalid }, { status: 400 });

  const top5 = topN(answers as Answers, 5);
  const rec = await recommend(answers as Answers, top5);

  const assessment = {
    id: newId(),
    answers: answers as Answers,
    top5: top5.map((s) => ({ id: s.useCase.id, score: s.score })),
    picks: rec.picks,
    summary: rec.summary,
    source: rec.source,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveAssessment(assessment);
  } catch (err) {
    console.error("[assess] save failed:", err);
    return NextResponse.json({ error: "Could not save assessment" }, { status: 500 });
  }

  return NextResponse.json({ ...assessment, ...(rec.error ? { grokError: rec.error } : {}) });
}
