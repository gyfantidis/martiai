import Link from "next/link";
import { notFound } from "next/navigation";
import { getAssessment } from "@/lib/store";
import { getUseCase, TIME_TO_VALUE_EL } from "@/lib/catalog";
import { findOption } from "@/lib/questions";
import { Logo } from "@/app/components/Logo";
import { ShareButton } from "./ShareButton";

export const dynamic = "force-dynamic";

const RANK_STYLES = [
  "from-violet-500/25 to-fuchsia-500/10 border-violet-400/40",
  "from-cyan-500/15 to-violet-500/5 border-white/10",
  "from-white/[0.05] to-white/[0.02] border-white/10",
];

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const a = await getAssessment(id);
  if (!a) notFound();

  const picks = a.picks
    .map((p) => ({ pick: p, uc: getUseCase(p.id) }))
    .filter((x): x is { pick: typeof x.pick; uc: NonNullable<typeof x.uc> } => Boolean(x.uc));
  const totalHours = picks.reduce((sum, { pick, uc }) => sum + (pick.hoursPerWeek ?? uc.hours), 0);
  const industry = findOption("industry", a.answers.industry);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <header className="flex items-center justify-between">
        <Logo />
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          {a.source === "grok" ? "✨ Επιλογή Grok" : "Επιλογή με κανόνες"}
        </span>
      </header>

      <section className="rise space-y-4">
        <p className="text-sm font-medium uppercase tracking-wider text-violet-300">
          {industry ? `${industry.emoji ?? ""} ${industry.label}` : "Τα αποτελέσματά σου"}
        </p>
        <h1 className="text-[2rem] font-bold leading-tight tracking-tight">Οι 3 πρώτες νίκες σου με AI</h1>
        {a.answers.about && (
          <blockquote className="border-l-2 border-violet-400/60 pl-3 text-slate-400">«{a.answers.about}»</blockquote>
        )}
        {a.summary && <p className="text-lg leading-relaxed text-slate-200">{a.summary}</p>}

        {totalHours > 0 && (
          <div className="flex items-center gap-4 rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-4">
            <span className="text-4xl font-bold tabular-nums text-emerald-300">~{totalHours}</span>
            <p className="text-sm leading-snug text-emerald-100">
              ώρες την εβδομάδα που μπορείς να κερδίσεις
              <span className="block text-emerald-200/60">εκτίμηση, αν εφαρμόσεις και τις 3</span>
            </p>
          </div>
        )}
      </section>

      <ol className="flex flex-col gap-4">
        {picks.map(({ pick, uc }, i) => (
          <li
            key={pick.id}
            className={`rise rounded-3xl border bg-gradient-to-br p-5 ${RANK_STYLES[i] ?? RANK_STYLES[2]}`}
            style={{ animationDelay: `${150 + i * 120}ms` }}
          >
            <div className="flex items-start gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-slate-950/50 text-2xl" aria-hidden>
                {uc.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  #{i + 1} · {uc.title}
                </p>
                <h2 className="mt-0.5 text-xl font-semibold leading-snug">{pick.headline || uc.title}</h2>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <Badge>⏱ ~{pick.hoursPerWeek ?? uc.hours} ώρες/εβδ.</Badge>
              <Badge>💶 {uc.cost}</Badge>
              <Badge>🛠 {uc.setup}</Badge>
            </div>

            <p className="mt-4 leading-relaxed text-slate-200">{pick.why}</p>

            {pick.firstStep && (
              <div className="mt-4 rounded-2xl bg-slate-950/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">👉 Πρώτο βήμα αυτή την εβδομάδα</p>
                <p className="mt-1.5 text-slate-100">{pick.firstStep}</p>
              </div>
            )}

            {pick.watchOut && (
              <p className="mt-3 text-sm text-amber-200/90">
                <span className="font-semibold">⚠️ Προσοχή:</span> {pick.watchOut}
              </p>
            )}

            <p className="mt-3 text-sm text-slate-400">
              Εργαλεία: {uc.tools.join(" · ")} · Αποτέλεσμα {TIME_TO_VALUE_EL[uc.timeToValue]}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-auto grid gap-3 pt-2">
        <ShareButton />
        <Link
          href="/assessment"
          className="block w-full rounded-2xl border border-white/10 py-4 text-center text-lg font-semibold active:bg-white/10"
        >
          Κάνε το τεστ ξανά
        </Link>
      </div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-slate-950/50 px-3 py-1 text-slate-200">{children}</span>;
}
