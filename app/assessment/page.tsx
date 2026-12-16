"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS, type Answers } from "@/lib/questions";

export default function AssessmentPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const q = QUESTIONS[step];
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
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      router.push(`/results/${data.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setSubmitting(false);
    }
  }

  function choose(value: string) {
    if (submitting) return;
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (step < QUESTIONS.length - 1) setStep(step + 1);
    else submit(next);
  }

  if (submitting) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-violet-500/30 border-t-violet-400" />
        <div>
          <p className="text-xl font-semibold">Grok is picking your top 3…</p>
          <p className="mt-1 text-slate-400">Scoring 12 AI use cases against your answers.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => (step === 0 ? router.push("/") : setStep(step - 1))}
          className="-ml-2 rounded-full p-2 text-slate-400 active:bg-slate-800"
          aria-label="Back"
        >
          ←
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full rounded-full bg-violet-500 transition-all" style={{ width: `${progress}%` }} />
        </div>
        <span className="w-10 text-right text-sm text-slate-400">
          {step + 1}/{QUESTIONS.length}
        </span>
      </div>

      <h1 className="text-2xl font-bold leading-snug">{q.title}</h1>
      {q.hint && <p className="mt-1 text-slate-400">{q.hint}</p>}

      <div className="mt-6 flex flex-col gap-3">
        {q.options.map((o) => {
          const selected = answers[q.id] === o.value;
          return (
            <button
              key={o.value}
              onClick={() => choose(o.value)}
              className={`min-h-14 rounded-2xl border px-5 py-4 text-left text-lg transition active:scale-[0.98] ${
                selected
                  ? "border-violet-400 bg-violet-500/20"
                  : "border-slate-800 bg-slate-900 active:bg-slate-800"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-red-200">
          <p>{error}</p>
          <button onClick={() => submit(answers)} className="mt-2 font-semibold underline">
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
