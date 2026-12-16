import Link from "next/link";
import { notFound } from "next/navigation";
import { getResult } from "@/lib/store";
import { ACADEMY, getProgram } from "@/lib/catalog";
import { findOption } from "@/lib/questions";
import { Logo } from "@/app/components/Logo";
import { ShareButton } from "./ShareButton";
import { TrialBooking } from "./TrialBooking";

export const dynamic = "force-dynamic";

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await getResult(id);
  if (!r) notFound();

  const picks = r.picks
    .map((pick) => ({ pick, program: getProgram(pick.id) }))
    .filter((x): x is { pick: typeof x.pick; program: NonNullable<typeof x.program> } => Boolean(x.program));
  const who = findOption("who", r.answers.who);
  const goal = findOption("goal", r.answers.goal);

  return (
    <div className="flex flex-1 flex-col gap-7">
      <header className="flex items-center justify-between">
        <Logo />
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
          {r.source === "grok" ? "Επιλογή coach · AI" : "Επιλογή με κανόνες"}
        </span>
      </header>

      <section className="rise space-y-4">
        <p className="kicker">
          {who?.label}
          {goal ? ` · ${goal.label}` : ""}
        </p>
        <h1 className="h-display text-[2.6rem]">
          Τα 3 τμήματα
          <br />
          <span className="text-blood-light">για {r.answers.who === "adult" ? "σένα" : "το παιδί σου"}</span>
        </h1>
        {r.answers.about && <blockquote className="border-l-2 border-blood pl-3 text-white/55">«{r.answers.about}»</blockquote>}
        {r.summary && <p className="text-lg leading-relaxed text-white/85">{r.summary}</p>}
      </section>

      <ol className="flex flex-col gap-4">
        {picks.map(({ pick, program }, i) => (
          <li
            key={pick.id}
            className={`rise card relative overflow-hidden p-5 ${i === 0 ? "border-blood/60" : ""}`}
            style={{ animationDelay: `${150 + i * 120}ms` }}
          >
            {i === 0 && (
              <span className="absolute right-0 top-0 rounded-bl-xl bg-blood px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-white">
                Top match
              </span>
            )}
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold text-white/15">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <p className="kicker">
                  {program.emoji} {program.title}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold leading-tight">{pick.headline || program.title}</h2>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <Badge>🗓 {program.schedule}</Badge>
              <Badge>💶 {program.price}</Badge>
              {pick.sessionsPerWeek && <Badge>🔁 {pick.sessionsPerWeek}×/εβδ.</Badge>}
              <Badge>👤 Coach {program.coach}</Badge>
            </div>

            <p className="mt-4 leading-relaxed text-white/85">{pick.why}</p>

            {pick.firstStep && (
              <div className="mt-4 rounded-xl border-l-4 border-blood bg-white/[0.04] p-4">
                <p className="kicker">Πρώτο βήμα</p>
                <p className="mt-1.5">{pick.firstStep}</p>
              </div>
            )}

            {pick.watchOut && (
              <p className="mt-3 text-sm text-amber-300/90">
                <span className="font-semibold">⚠️ Πρόσεξε:</span> {pick.watchOut}
              </p>
            )}

            <a href={`#book-${program.id}`} className="btn-primary mt-5 !py-3 !text-base">
              Δωρεάν δοκιμαστικό
            </a>
          </li>
        ))}
      </ol>

      <TrialBooking
        resultId={r.id}
        programs={picks.map(({ program }) => ({ id: program.id, title: program.title, schedule: program.schedule }))}
        note={ACADEMY.trialNote}
      />

      <div className="grid gap-3">
        <ShareButton />
        <Link href="/assessment" className="btn-ghost">
          Κάνε το τεστ ξανά
        </Link>
      </div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-white/80">{children}</span>;
}
