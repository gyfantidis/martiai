// Grok (xAI) over its OpenAI-compatible Chat Completions API, with structured output.
// Tries the main model, then a fast non-reasoning model, then the rule-based fallback.
import type { Offer } from "./matching";
import type { Answers } from "./questions";
import { SYSTEM_PROMPT, buildUserPrompt, responseSchema } from "./prompts";

export type Pick = {
  id: string;
  headline?: string;
  why: string;
  firstStep: string;
  sessionsPerWeek?: number;
  watchOut?: string;
};
export type Recommendation = {
  source: "grok" | "fallback";
  model?: string;
  ms?: number;
  summary: string;
  picks: Pick[];
  error?: string;
};

const BASE_URL = process.env.GROK_BASE_URL || "https://api.x.ai/v1";

type Attempt = { model: string; effort?: string; timeoutMs: number };

function attempts(): Attempt[] {
  const main: Attempt = {
    model: process.env.GROK_MODEL || "grok-4.6",
    effort: process.env.GROK_REASONING_EFFORT ?? "low", // set empty to send none
    timeoutMs: Number(process.env.GROK_TIMEOUT_MS) || 30_000,
  };
  const fast = process.env.GROK_FALLBACK_MODEL ?? "grok-4.20-0309-non-reasoning";
  return fast && fast !== main.model ? [main, { model: fast, timeoutMs: 15_000 }] : [main];
}

export async function recommend(answers: Answers, candidates: Offer[]): Promise<Recommendation> {
  const apiKey = process.env.GROK_API_KEY;
  if (!apiKey) return fallback(candidates, "GROK_API_KEY not set");
  const errors: string[] = [];
  for (const a of attempts()) {
    const started = Date.now();
    try {
      const rec = await callGrok(apiKey, a, answers, candidates);
      return { ...rec, model: a.model, ms: Date.now() - started };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(`[grok] ${a.model} failed after ${Date.now() - started}ms:`, message);
      errors.push(`${a.model}: ${message}`);
    }
  }
  return fallback(candidates, errors.join(" | "));
}

async function callGrok(apiKey: string, a: Attempt, answers: Answers, candidates: Offer[]): Promise<Recommendation> {
  const ids = candidates.map((o) => o.cls.id);
  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: a.model,
      temperature: 0.5,
      ...(a.effort ? { reasoning_effort: a.effort } : {}),
      response_format: {
        type: "json_schema",
        json_schema: { name: "recommendations", strict: true, schema: responseSchema(ids) },
      },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(answers, candidates) },
      ],
    }),
    signal: AbortSignal.timeout(a.timeoutMs),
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
  const allowed = new Set(ids);
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const picks: Pick[] = (Array.isArray(parsed?.picks) ? parsed.picks : [])
    .filter((p: any) => p && allowed.has(p.id) && str(p.why))
    .map((p: any) => ({
      id: p.id,
      headline: str(p.headline) || undefined,
      why: str(p.why),
      firstStep: str(p.firstStep),
      sessionsPerWeek: Number.isFinite(p.sessionsPerWeek) ? Math.max(1, Math.min(5, Math.round(p.sessionsPerWeek))) : undefined,
      watchOut: str(p.watchOut) || undefined,
    }))
    .filter((p: Pick, i: number, arr: Pick[]) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, 3);

  if (picks.length < 3) throw new Error(`Grok returned ${picks.length} valid picks`);
  return { source: "grok", summary: str(parsed.summary), picks };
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

export function fallback(candidates: Offer[], error?: string): Recommendation {
  return {
    source: "fallback",
    error,
    summary: "Αυτά είναι τα τρία τμήματα που ταιριάζουν καλύτερα στις απαντήσεις σου. Το πρώτο μάθημα είναι δωρεάν.",
    picks: candidates.slice(0, 3).map((o) => ({
      id: o.cls.id,
      why: `${o.program.summary} Στο ${o.gym.name} (${o.gym.area}, ${o.gym.rating}★)${o.coach ? ` με τον/την ${o.coach.name}` : ""}.`,
      firstStep: `Πήγαινε για δωρεάν δοκιμαστικό στο ${o.gym.name}, ${o.cls.days.join("/")} ${o.cls.time}. Φέρε φόρμα, νερό και πετσέτα.`,
      sessionsPerWeek: 2,
      watchOut: o.program.risk,
    })),
  };
}
