"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, type Answers } from "@/lib/questions";

const LOADING_STEPS = [
  "Διαβάζω τις απαντήσεις σου…",
  "Βαθμολογώ 12 λύσεις AI…",
  "Το Grok σκέφτεται την επιχείρησή σου…",
  "Υπολογίζω ώρες και κόστος…",
  "Γράφω το πρώτο σου βήμα…",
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
          className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-xl text-slate-300 active:bg-white/10"
          aria-label="Πίσω"
        >
          ←
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${Math.max(4, progress)}%` }}
          />
        </div>
        <span className="w-10 text-right text-sm tabular-nums text-slate-400">
          {step + 1}/{QUESTIONS.length}
        </span>
      </div>

      <div key={q.id} className="rise flex flex-1 flex-col">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight">{q.title}</h1>
        {q.hint && <p className="mt-2 text-slate-400">{q.hint}</p>}

        {q.kind === "choice" ? (
          <div className="mt-6 grid gap-3">
            {q.options.map((o) => {
              const selected = answers[q.id] === o.value;
              return (
                <button
                  key={o.value}
                  onClick={() => next(o.value)}
                  className={`flex min-h-[3.75rem] items-center gap-4 rounded-2xl border px-4 py-3 text-left text-[1.05rem] font-medium transition active:scale-[0.98] ${
                    selected
                      ? "border-violet-400 bg-violet-500/20 shadow-lg shadow-violet-500/10"
                      : "border-white/10 bg-white/[0.04] active:bg-white/10"
                  }`}
                >
                  {o.emoji && (
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-xl" aria-hidden>
                      {o.emoji}
                    </span>
                  )}
                  <span className="flex-1">{o.label}</span>
                  {selected && <span className="text-violet-300">✓</span>}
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
          className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-base leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
        />
        <span className="pointer-events-none absolute bottom-3 right-4 text-xs tabular-nums text-slate-500">
          {text.length}/{props.maxLength}
        </span>
      </div>

      {!trimmed && (
        <div className="mt-4">
          <p className="mb-2 text-sm text-slate-500">Ή ξεκίνα από ένα παράδειγμα:</p>
          <div className="flex flex-wrap gap-2">
            {props.examples.map((ex) => (
              <button
                key={ex}
                onClick={() => setText(ex)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-sm text-slate-300 active:bg-white/10"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="sticky bottom-0 mt-auto space-y-2 bg-gradient-to-t from-slate-950 via-slate-950/90 pb-1 pt-6">
        <button
          onClick={() => props.onDone(trimmed)}
          disabled={!trimmed}
          className="block w-full rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 py-4 text-center text-lg font-semibold text-white shadow-xl shadow-violet-600/30 transition active:scale-[0.98] disabled:opacity-40 disabled:shadow-none"
        >
          Δείξε μου τις 3 λύσεις ✨
        </button>
        <button onClick={() => props.onDone("")} className="block w-full py-2 text-center text-slate-400">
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
        <div className="absolute inset-0 animate-ping rounded-full bg-violet-500/20" />
        <div className="absolute inset-0 grid place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-4xl shadow-2xl shadow-violet-500/40">
          ✨
        </div>
      </div>
      <ul className="mx-auto space-y-3">
        {LOADING_STEPS.map((s, n) => (
          <li
            key={s}
            className={`flex items-center gap-3 text-lg transition-opacity duration-500 ${
              n < i ? "text-slate-500" : n === i ? "text-slate-100" : "text-slate-700"
            }`}
          >
            <span className="w-5 text-center">{n < i ? "✓" : n === i ? "•" : "·"}</span>
            {s}
          </li>
        ))}
      </ul>
      <p className="text-center text-sm text-slate-500">Συνήθως 5–15 δευτερόλεπτα</p>
    </div>
  );
}
