// Deterministic scoring: same answers -> same ranking, no AI involved.
import { CATALOG, type UseCase } from "./catalog";
import { QUESTIONS, findOption, type Answers } from "./questions";

export type Scored = { useCase: UseCase; score: number; reasons: string[] };

function level(answers: Answers, questionId: string): number {
  return findOption(questionId, answers[questionId])?.level ?? 0;
}

export function scoreUseCases(answers: Answers): Scored[] {
  // Collect tags from all answers. The "pain" answer counts double: it is what they care about most.
  const tags: Record<string, number> = {};
  for (const q of QUESTIONS) {
    const opt = findOption(q.id, answers[q.id]);
    for (const t of opt?.tags ?? []) tags[t] = (tags[t] ?? 0) + (q.id === "pain" ? 2 : 1);
  }

  const tech = level(answers, "tech");
  const budget = level(answers, "budget");
  const data = level(answers, "data");
  const timeline = level(answers, "timeline");

  const scored = CATALOG.map((uc) => {
    let raw = 0;
    const reasons: string[] = [];
    for (const [tag, weight] of Object.entries(uc.tags)) {
      if (tags[tag]) {
        raw += weight * tags[tag];
        reasons.push(`matches "${tag}"`);
      }
    }
    if (tech < uc.minTech) { raw -= 4 * (uc.minTech - tech); reasons.push("needs more tech skills"); }
    if (budget < uc.minBudget) { raw -= 4 * (uc.minBudget - budget); reasons.push("above budget"); }
    if (data < uc.minData) { raw -= 3 * (uc.minData - data); reasons.push("needs more digital data"); }
    if (timeline === 0 && uc.timeToValue === "days") { raw += 3; reasons.push("quick win"); }
    if (timeline === 0 && uc.timeToValue === "months") raw -= 3;
    return { useCase: uc, raw, reasons };
  });

  const max = Math.max(1, ...scored.map((s) => s.raw));
  return scored
    .map((s) => ({
      useCase: s.useCase,
      score: Math.max(0, Math.round((s.raw / max) * 100)),
      reasons: s.reasons,
    }))
    .sort((a, b) => b.score - a.score || a.useCase.id.localeCompare(b.useCase.id));
}

export function topN(answers: Answers, n = 5): Scored[] {
  return scoreUseCases(answers).slice(0, n);
}
