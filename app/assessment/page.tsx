"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, type Answers } from "@/lib/questions";

const LOADING_STEPS = [
  "Διαβάζω τις απαντήσεις σου…",
  "Ελέγχω ποια τμήματα ταιριάζουν στην ηλικία…",
  "Ο coach ζυγίζει στόχο και επαφή…",
  "Κοιτάζω το πρόγραμμα της εβδομάδας…",
  "Ετοιμάζω το δοκιμαστικό σου…",
];

export default function AssessmentPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const q = QUESTIONS[step];
  const isLast = step === QUESTIONS.length - 1;
  const progress = ((step + (submitting ? 1 : 0)) / QUESTIONS.length) * 100;

  async function submit(final: Answers) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: final }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Κάτι πήγε στραβά.");
      router.push(`/results/${data.id}`);
    } catch (e) {
      setError(e instanceof Error && e.message !== "Failed to fetch" ? e.message : "Χάθηκε η σύνδεση. Δοκίμασε ξανά.");
      setSubmitting(false);
    }
  }

  function next(value: string) {
    if (submitting) return;
    const nextAnswers = { ...answers, [q.id]: value };
    setAnswers(nextAnswers);
    if (isLast) submit(nextAnswers);
    else setStep(step + 1);
  }

  if (submitting) return <Loading />;

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-8 flex items-center gap-3">
        <button
          onClick={() => (step === 0 ? router.push("/") : setStep(step - 1))}
          className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-xl text-white/70 active:bg-white/10"
          aria-label="Πίσω"
        >
          ←
        </button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-blood transition-all duration-500"
            style={{ width: `${Math.max(4, progress)}%` }}
          />
        </div>
        <span className="w-10 text-right font-display text-sm font-bold tabular-nums text-white/50">
          {step + 1}/{QUESTIONS.length}
        </span>
      </div>

      <div key={q.id} className="rise flex flex-1 flex-col">
        <p className="kicker">Ερώτηση {step + 1}</p>
        <h1 className="h-display mt-2 text-[2.1rem]">{q.title}</h1>
        {q.hint && <p className="mt-3 text-white/55">{q.hint}</p>}

        {q.kind === "choice" ? (
          <div className="mt-6 grid gap-3">
            {q.options.map((o) => {
              const selected = answers[q.id] === o.value;
              return (
                <button
                  key={o.value}
                  onClick={() => next(o.value)}
                  className={`flex min-h-[3.75rem] items-center gap-4 rounded-xl border px-4 py-3 text-left text-[1.05rem] font-medium transition active:scale-[0.98] ${
                    selected ? "border-blood bg-blood/15" : "border-white/10 bg-mat active:border-blood/60 active:bg-blood/10"
                  }`}
                >
                  {o.emoji && (
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/5 text-xl" aria-hidden>
                      {o.emoji}
                    </span>
                  )}
                  <span className="flex-1">{o.label}</span>
                  {selected && <span className="font-bold text-blood-light">✓</span>}
                </button>
              );
            })}
          </div>
        ) : (
          <TextStep
            key={q.id}
            initial={answers[q.id] ?? ""}
            placeholder={q.placeholder}
            maxLength={q.maxLength}
            examples={q.examples}
            onDone={next}
          />
        )}

        {error && (
          <div className="mt-6 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-red-200">
            <p>{error}</p>
            <button onClick={() => submit(answers)} className="mt-2 font-semibold underline">
              Δοκίμασε ξανά
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function TextStep(props: {
  initial: string;
  placeholder: string;
  maxLength: number;
  examples: string[];
  onDone: (value: string) => void;
}) {
  const [text, setText] = useState(props.initial);
  const trimmed = text.trim();

  return (
    <div className="mt-6 flex flex-1 flex-col">
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, props.maxLength))}
          placeholder={props.placeholder}
          rows={4}
          maxLength={props.maxLength}
          enterKeyHint="done"
          className="w-full resize-none rounded-xl border border-white/10 bg-mat p-4 text-base leading-relaxed text-bone placeholder:text-white/35 focus:border-blood focus:outline-none focus:ring-2 focus:ring-blood/30"
        />
        <span className="pointer-events-none absolute bottom-3 right-4 text-xs tabular-nums text-white/35">
          {text.length}/{props.maxLength}
        </span>
      </div>

      {!trimmed && (
        <div className="mt-4">
          <p className="mb-2 text-sm text-white/45">Ή ξεκίνα από ένα παράδειγμα:</p>
          <div className="flex flex-wrap gap-2">
            {props.examples.map((ex) => (
              <button
                key={ex}
                onClick={() => setText(ex)}
                className="rounded-full border border-white/10 bg-mat px-3 py-2 text-left text-sm text-white/75 active:bg-white/10"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="sticky bottom-0 mt-auto space-y-2 bg-gradient-to-t from-ink via-ink/95 pb-1 pt-6">
        <button
          onClick={() => props.onDone(trimmed)}
          disabled={!trimmed}
          className="btn-primary"
        >
          Δείξε μου τα 3 τμήματα →
        </button>
        <button onClick={() => props.onDone("")} className="block w-full py-2 text-center text-white/50">
          Παράλειψη
        </button>
      </div>
    </div>
  );
}

function Loading() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => Math.min(n + 1, LOADING_STEPS.length - 1)), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-1 flex-col justify-center gap-8">
      <div className="relative mx-auto h-24 w-24">
        <div className="absolute inset-0 animate-ping rounded-2xl bg-blood/25" />
        <div className="strike absolute inset-0 grid -skew-x-6 place-items-center rounded-2xl bg-blood text-5xl">🥋</div>
      </div>
      <ul className="mx-auto space-y-3">
        {LOADING_STEPS.map((s, n) => (
          <li
            key={s}
            className={`flex items-center gap-3 text-lg transition-opacity duration-500 ${
              n < i ? "text-white/40" : n === i ? "text-bone" : "text-white/15"
            }`}
          >
            <span className="w-5 text-center text-blood-light">{n < i ? "✓" : n === i ? "•" : "·"}</span>
            {s}
          </li>
        ))}
      </ul>
      <p className="text-center text-sm text-white/40">Συνήθως 5–15 δευτερόλεπτα</p>
    </div>
  );
}
