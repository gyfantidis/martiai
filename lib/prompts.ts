import type { Scored } from "./scoring";
import { describeAnswers, type Answers } from "./questions";

export const SYSTEM_PROMPT = `You are martiAI, a pragmatic AI adoption advisor for small and medium businesses.
You receive a business profile and 5 candidate AI use cases already ranked by a scoring engine.
Pick exactly 3 of the candidates that fit this business best and explain why in plain, friendly language.
Rules:
- Only use ids from the candidate list.
- Each "why" is 1-2 short sentences that refer to the business's own answers.
- Each "firstStep" is one concrete action they can do this week.
- "summary" is one encouraging sentence about their overall AI opportunity.
- Respond with JSON only, no markdown, matching:
{"summary": string, "picks": [{"id": string, "why": string, "firstStep": string}]}`;

export function buildUserPrompt(answers: Answers, top5: Scored[]): string {
  const profile = describeAnswers(answers)
    .map((p) => `- ${p.question} ${p.answer}`)
    .join("\n");
  const candidates = top5
    .map(
      (s, i) =>
        `${i + 1}. id="${s.useCase.id}" — ${s.useCase.title} (score ${s.score}/100): ${s.useCase.summary} Tools: ${s.useCase.tools.join(", ")}. Time to value: ${s.useCase.timeToValue}.`,
    )
    .join("\n");
  return `Business profile:\n${profile}\n\nCandidates:\n${candidates}`;
}
