"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, type Answers } from "@/lib/questions";

/** Desktop grids that stay even: 6 options in 3 columns, 4 in a 2×2, 3 in one row. */
function optionGridClass(count: number) {
  const base = "mt-6 grid gap-3 lg:mt-10 lg:gap-4 xl:gap-5";
  if (count >= 5) return `${base} md:grid-cols-2 xl:grid-cols-3`;
  if (count === 4) return `${base} md:grid-cols-2`;
  return `${base} md:grid-cols-2 md:max-xl:[&>button:last-child:nth-child(odd)]:col-span-2 xl:grid-cols-3`;
}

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
      <div className="mb-8 flex items-center gap-3 lg:mb-12 lg:gap-5">
        <button
          onClick={() => (step === 0 ? router.push("/") : setStep(step - 1))}
          className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-xl text-slate-300 active:bg-white/10 lg:h-12 lg:w-12 lg:text-2xl"
          aria-label="Πίσω"
        >
          ←
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10 lg:h-2.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${Math.max(4, progress)}%` }}
          />
        </div>
        <span className="w-10 text-right text-sm tabular-nums text-slate-400 lg:w-14 lg:text-base">
          {step + 1}/{QUESTIONS.length}
        </span>
      </div>

      <div key={q.id} className="rise flex flex-1 flex-col lg:justify-center">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl xl:text-6xl">{q.title}</h1>
        {q.hint && <p className="mt-2 text-slate-400 lg:mt-3 lg:text-lg xl:text-xl">{q.hint}</p>}

        {q.kind === "choice" ? (
          <div className={optionGridClass(q.options.length)}>
            {q.options.map((o) => {
              const selected = answers[q.id] === o.value;
              return (
                <button
                  key={o.value}
                  onClick={() => next(o.value)}
                  className={`flex min-h-[3.75rem] items-center gap-4 rounded-2xl border px-4 py-3 text-left text-[1.05rem] font-medium transition active:scale-[0.98] lg:min-h-[5rem] lg:gap-5 lg:rounded-3xl lg:px-5 lg:py-4 lg:text-lg xl:min-h-[5.5rem] xl:text-xl ${
                    selected
                      ? "border-violet-400 bg-violet-500/20 shadow-lg shadow-violet-500/10"
                      : "border-white/10 bg-white/[0.04] active:bg-white/10 md:hover:border-violet-400/40 md:hover:bg-white/[0.08]"
                  }`}
                >
                  {o.emoji && (
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/5 text-xl lg:h-12 lg:w-12 lg:text-2xl" aria-hidden>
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
          <div className="mt-6 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-red-200 lg:p-5 lg:text-lg">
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
    <div className="mt-6 flex flex-1 flex-col lg:mt-10 lg:grid lg:flex-none lg:grid-cols-2 lg:content-start lg:gap-x-12 lg:gap-y-8">
      <div className="relative lg:col-start-1 lg:row-start-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, props.maxLength))}
          placeholder={props.placeholder}
          rows={4}
          maxLength={props.maxLength}
          enterKeyHint="done"
          className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-base leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 lg:min-h-[16rem] lg:rounded-3xl lg:p-6 lg:text-lg"
        />
        <span className="pointer-events-none absolute bottom-3 right-4 text-xs tabular-nums text-slate-500 lg:bottom-4 lg:right-5 lg:text-sm">
          {text.length}/{props.maxLength}
        </span>
      </div>

      {!trimmed && (
        <div className="mt-4 lg:col-start-2 lg:row-start-1 lg:mt-0">
          <p className="mb-2 text-sm text-slate-500 lg:mb-3 lg:text-base">Ή ξεκίνα από ένα παράδειγμα:</p>
          <div className="flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-3">
            {props.examples.map((ex) => (
              <button
                key={ex}
                onClick={() => setText(ex)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-sm text-slate-300 active:bg-white/10 md:hover:border-white/20 md:hover:bg-white/[0.08] lg:px-4 lg:py-3 lg:text-base"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="sticky bottom-0 mt-auto space-y-2 bg-gradient-to-t from-slate-950 via-slate-950/90 pb-1 pt-6 lg:static lg:col-start-1 lg:row-start-2 lg:mt-0 lg:bg-none lg:pb-0 lg:pt-0">
        <button
          onClick={() => props.onDone(trimmed)}
          disabled={!trimmed}
          className="block w-full rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 py-4 text-center text-lg font-semibold text-white shadow-xl shadow-violet-600/30 transition active:scale-[0.98] disabled:opacity-40 disabled:shadow-none md:hover:brightness-110 lg:py-5 lg:text-xl"
        >
          Δείξε μου τις 3 λύσεις ✨
        </button>
        <button onClick={() => props.onDone("")} className="block w-full py-2 text-center text-slate-400 md:hover:text-slate-200 lg:py-3 lg:text-base">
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
    <div className="flex flex-1 flex-col justify-center gap-8 lg:items-center lg:gap-12">
      <div className="relative mx-auto h-24 w-24 lg:h-32 lg:w-32">
        <div className="absolute inset-0 animate-ping rounded-full bg-violet-500/20" />
        <div className="absolute inset-0 grid place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-4xl shadow-2xl shadow-violet-500/40 lg:text-5xl">
          ✨
        </div>
      </div>
      <ul className="mx-auto space-y-3 lg:space-y-4">
        {LOADING_STEPS.map((s, n) => (
          <li
            key={s}
            className={`flex items-center gap-3 text-lg transition-opacity duration-500 lg:gap-4 lg:text-2xl ${
              n < i ? "text-slate-500" : n === i ? "text-slate-100" : "text-slate-700"
            }`}
          >
            <span className="w-5 text-center lg:w-8">{n < i ? "✓" : n === i ? "•" : "·"}</span>
            {s}
          </li>
        ))}
      </ul>
      <p className="text-center text-sm text-slate-500 lg:text-base">Συνήθως 5–15 δευτερόλεπτα</p>
    </div>
  );
}
