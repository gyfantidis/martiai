// Grok (xAI) call over its OpenAI-compatible Chat Completions API, with a rule-based fallback.
import type { Scored } from "./scoring";
import type { Answers } from "./questions";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompts";

export type Pick = { id: string; why: string; firstStep: string };
export type Recommendation = {
  source: "grok" | "fallback";
  summary: string;
  picks: Pick[];
  error?: string;
};

const BASE_URL = process.env.GROK_BASE_URL || "https://api.x.ai/v1";
const MODEL = process.env.GROK_MODEL || "grok-4.6";
const TIMEOUT_MS = 25_000;

export async function recommend(answers: Answers, top5: Scored[]): Promise<Recommendation> {
  const apiKey = process.env.GROK_API_KEY;
  if (!apiKey) return fallback(top5, "GROK_API_KEY not set");
  try {
    return await callGrok(apiKey, answers, top5);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[grok] falling back:", message);
    return fallback(top5, message);
  }
}

async function callGrok(apiKey: string, answers: Answers, top5: Scored[]): Promise<Recommendation> {
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(answers, top5) },
      ],
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`xAI API ${res.status}: ${body.slice(0, 300)}`);
  }

  const json = await res.json();
  const content: string | undefined = json?.choices?.[0]?.message?.content;
  if (!content) throw new Error("xAI API returned no message content");

  const parsed = parseJson(content);
  const allowed = new Set(top5.map((s) => s.useCase.id));
  const picks: Pick[] = (Array.isArray(parsed?.picks) ? parsed.picks : [])
    .filter((p: any) => p && allowed.has(p.id) && typeof p.why === "string")
    .map((p: any) => ({ id: p.id, why: p.why, firstStep: String(p.firstStep ?? "") }))
    .filter((p: Pick, i: number, arr: Pick[]) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, 3);

  if (picks.length < 3) throw new Error(`Grok returned ${picks.length} valid picks`);
  return {
    source: "grok",
    summary: typeof parsed.summary === "string" ? parsed.summary : "",
    picks,
  };
}

function parseJson(text: string): any {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/); // tolerate ```json fences or extra prose
    if (!match) throw new Error("Grok response was not JSON");
    return JSON.parse(match[0]);
  }
}

export function fallback(top5: Scored[], error?: string): Recommendation {
  return {
    source: "fallback",
    error,
    summary: "Here are the three AI use cases that best match your answers.",
    picks: top5.slice(0, 3).map((s) => ({
      id: s.useCase.id,
      why: `${s.useCase.summary} It scored ${s.score}/100 for your business${
        s.reasons.includes("quick win") ? " and can show results within days" : ""
      }.`,
      firstStep: `Try ${s.useCase.tools[0]} on a free trial this week.`,
    })),
  };
}
