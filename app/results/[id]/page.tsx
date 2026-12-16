import Link from "next/link";
import { notFound } from "next/navigation";
import { getAssessment } from "@/lib/store";
import { getUseCase } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = await getAssessment(id);
  if (!a) notFound();

  const scoreOf = (ucId: string) => a.top5.find((t) => t.id === ucId)?.score;

  return (
    <div className="flex flex-1 flex-col gap-6">
      <header className="flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          marti<span className="text-violet-400">AI</span>
        </Link>
        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
          {a.source === "grok" ? "✨ Picked by Grok" : "Rule-based picks"}
        </span>
      </header>

      <section>
        <h1 className="text-3xl font-bold leading-tight">Your top 3 AI wins</h1>
        {a.summary && <p className="mt-2 text-lg text-slate-300">{a.summary}</p>}
      </section>

      <ol className="flex flex-col gap-4">
        {a.picks.map((p, i) => {
          const uc = getUseCase(p.id);
          if (!uc) return null;
          const score = scoreOf(p.id);
          return (
            <li key={p.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-5">
              <div className="flex items-start gap-3">
                <span className="text-3xl" aria-hidden>
                  {uc.emoji}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-violet-300">#{i + 1}</p>
                  <h2 className="text-xl font-semibold leading-snug">{uc.title}</h2>
                </div>
                {score !== undefined && (
                  <span className="rounded-full bg-violet-500/20 px-2.5 py-1 text-sm font-semibold text-violet-200">
                    {score}
                  </span>
                )}
              </div>
              <p className="mt-3 text-slate-200">{p.why}</p>
              {p.firstStep && (
                <div className="mt-4 rounded-2xl bg-slate-800/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">First step this week</p>
                  <p className="mt-1 text-slate-100">{p.firstStep}</p>
                </div>
              )}
              <p className="mt-3 text-sm text-slate-400">Tools: {uc.tools.join(" · ")}</p>
            </li>
          );
        })}
      </ol>

      <Link
        href="/assessment"
        className="mt-auto block w-full rounded-2xl border border-slate-700 py-4 text-center text-lg font-semibold active:bg-slate-800"
      >
        Take it again
      </Link>
    </div>
  );
}
