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
    <div className="flex flex-1 flex-col gap-6 lg:gap-10">
      <header className="flex items-center justify-between">
        <Logo />
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 lg:px-4 lg:py-1.5 lg:text-sm">
          {a.source === "grok" ? "✨ Επιλογή Grok" : "Επιλογή με κανόνες"}
        </span>
      </header>

      <section className="rise space-y-4 lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.7fr)] lg:items-center lg:gap-10 lg:space-y-0 xl:gap-14">
        <div className="space-y-4 lg:space-y-5">
          <p className="text-sm font-medium uppercase tracking-wider text-violet-300 lg:text-base">
            {industry ? `${industry.emoji ?? ""} ${industry.label}` : "Τα αποτελέσματά σου"}
          </p>
          <h1 className="text-[2rem] font-bold leading-tight tracking-tight lg:text-balance lg:text-5xl xl:text-6xl">Οι 3 πρώτες νίκες σου με AI</h1>
          {a.answers.about && (
            <blockquote className="border-l-2 border-violet-400/60 pl-3 text-slate-400 lg:pl-4 lg:text-lg">«{a.answers.about}»</blockquote>
          )}
          {a.summary && <p className="text-lg leading-relaxed text-slate-200 lg:text-xl xl:text-2xl">{a.summary}</p>}
        </div>

        {totalHours > 0 && (
          <div className="flex items-center gap-4 rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-4 lg:flex-col lg:items-start lg:justify-center lg:gap-2 lg:p-8">
            <span className="text-4xl font-bold tabular-nums text-emerald-300 lg:text-6xl xl:text-7xl">~{totalHours}</span>
            <p className="text-sm leading-snug text-emerald-100 lg:text-base xl:text-lg">
              ώρες την εβδομάδα που μπορείς να κερδίσεις
              <span className="block text-emerald-200/60">εκτίμηση, αν εφαρμόσεις και τις 3</span>
            </p>
          </div>
        )}
      </section>

      <ol className="grid gap-4 lg:grid-cols-2 lg:gap-5 xl:grid-cols-3 xl:gap-6">
        {picks.map(({ pick, uc }, i) => (
          <li
            key={pick.id}
            className={`rise flex flex-col rounded-3xl border bg-gradient-to-br p-5 lg:p-6 xl:p-7 ${RANK_STYLES[i] ?? RANK_STYLES[2]}`}
            style={{ animationDelay: `${150 + i * 120}ms` }}
          >
            <div className="flex items-start gap-3 lg:gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-slate-950/50 text-2xl lg:h-14 lg:w-14 lg:text-3xl" aria-hidden>
                {uc.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  #{i + 1} · {uc.title}
                </p>
                <h2 className="mt-0.5 text-xl font-semibold leading-snug lg:text-2xl">{pick.headline || uc.title}</h2>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-sm lg:mt-5">
              <Badge>⏱ ~{pick.hoursPerWeek ?? uc.hours} ώρες/εβδ.</Badge>
              <Badge>💶 {uc.cost}</Badge>
              <Badge>🛠 {uc.setup}</Badge>
            </div>

            <p className="mt-4 leading-relaxed text-slate-200 lg:mt-5 lg:text-lg">{pick.why}</p>

            {pick.firstStep && (
              <div className="mt-4 rounded-2xl bg-slate-950/50 p-4 lg:p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-300">👉 Πρώτο βήμα αυτή την εβδομάδα</p>
                <p className="mt-1.5 text-slate-100 lg:text-lg">{pick.firstStep}</p>
              </div>
            )}

            {pick.watchOut && (
              <p className="mt-3 text-sm text-amber-200/90 lg:text-base">
                <span className="font-semibold">⚠️ Προσοχή:</span> {pick.watchOut}
              </p>
            )}

            <p className="mt-3 text-sm text-slate-400 lg:mt-auto lg:pt-5 lg:text-base">
              Εργαλεία: {uc.tools.join(" · ")} · Αποτέλεσμα {TIME_TO_VALUE_EL[uc.timeToValue]}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-auto grid gap-3 pt-2 md:grid-cols-2 md:gap-4 lg:mx-auto lg:w-full lg:max-w-3xl lg:pt-4">
        <ShareButton />
        <Link
          href="/assessment"
          className="block w-full rounded-2xl border border-white/10 py-4 text-center text-lg font-semibold active:bg-white/10 md:hover:bg-white/10 lg:py-5 lg:text-xl"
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
