import Link from "next/link";
import { notFound } from "next/navigation";
import { getResult } from "@/lib/store";
import { PLATFORM, getProgram } from "@/lib/catalog";
import { getDirectory, indexDirectory } from "@/lib/directory";
import { LEVEL_EL } from "@/lib/mockData";
import { findOption } from "@/lib/questions";
import { Logo } from "@/app/components/Logo";
import { ShareButton } from "./ShareButton";
import { TrialBooking } from "./TrialBooking";

export const dynamic = "force-dynamic";

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await getResult(id);
  if (!r) notFound();

  const { classById, gymById, coachById } = indexDirectory(await getDirectory());
  const picks = r.picks.flatMap((pick) => {
    const cls = classById.get(pick.id);
    const gym = cls && gymById.get(cls.gymId);
    const program = cls && getProgram(cls.programId);
    if (!cls || !gym || !program) return [];
    return [{ pick, cls, gym, program, coach: coachById.get(cls.coachId) }];
  });
  const who = findOption("who", r.answers.who);
  const goal = findOption("goal", r.answers.goal);

  return (
    <div className="flex flex-1 flex-col gap-7">
      <header className="flex items-center justify-between">
        <Logo />
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
          {r.source === "grok" ? "Επιλογή AI coach" : "Επιλογή με κανόνες"}
        </span>
      </header>

      <section className="rise space-y-4">
        <p className="kicker">
          {who?.label}
          {goal ? ` · ${goal.label}` : ""}
        </p>
        <h1 className="h-display text-[2.6rem]">
          Οι 3 προτάσεις
          <br />
          <span className="text-blood-light">για {r.answers.who === "adult" ? "σένα" : "το παιδί σου"}</span>
        </h1>
        {r.answers.about && <blockquote className="border-l-2 border-blood pl-3 text-white/55">«{r.answers.about}»</blockquote>}
        {r.summary && <p className="text-lg leading-relaxed text-white/85">{r.summary}</p>}
      </section>

      <ol className="flex flex-col gap-4">
        {picks.map(({ pick, cls, gym, program, coach }, i) => (
          <li
            key={pick.id}
            className={`rise card relative overflow-hidden ${i === 0 ? "border-blood/60" : ""}`}
            style={{ animationDelay: `${150 + i * 120}ms` }}
          >
            {i === 0 && (
              <span className="absolute right-0 top-0 rounded-bl-xl bg-blood px-3 py-1 font-display text-xs font-bold uppercase tracking-wider text-white">
                Top match
              </span>
            )}

            <div className="p-5 pb-4">
              <div className="flex items-center gap-3">
                <span className="font-display text-4xl font-extrabold text-white/15">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="kicker">
                    {program.emoji} {program.title}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold leading-tight">{pick.headline || program.title}</h2>
                </div>
              </div>
            </div>

            <Link href={`/gyms#${gym.id}`} className="mx-5 flex items-center gap-3 rounded-xl bg-white/[0.05] p-3 active:bg-white/10">
              <span className="grid h-11 w-11 shrink-0 -skew-x-6 place-items-center rounded-lg bg-blood/20 font-display text-lg font-extrabold text-blood-light">
                {gym.name.charAt(0)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{gym.name}</span>
                <span className="block text-sm text-white/55">
                  📍 {gym.area} · <span className="text-amber-300">★ {gym.rating.toFixed(1)}</span> ({gym.reviews})
                </span>
              </span>
              <span className="text-white/30">›</span>
            </Link>

            <div className="px-5 pb-5">
              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                <Badge>🗓 {cls.days.join("/")} {cls.time !== "—" ? cls.time : ""}</Badge>
                <Badge>💶 {cls.priceMonth}€/μήνα</Badge>
                <Badge>📶 {LEVEL_EL[cls.level]}</Badge>
                {pick.sessionsPerWeek && <Badge>🔁 {pick.sessionsPerWeek}×/εβδ.</Badge>}
                {cls.spots <= 3 && <Badge tone="hot">🔥 {cls.spots} θέσεις</Badge>}
              </div>

              <p className="mt-4 leading-relaxed text-white/85">{pick.why}</p>

              {coach && (
                <p className="mt-3 text-sm text-white/60">
                  <span className="font-semibold text-bone">👤 {coach.name}</span> · {coach.rank}
                </p>
              )}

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

              <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
                <a href={`#book-${cls.id}`} className="btn-primary !py-3 !text-base">
                  Δωρεάν δοκιμαστικό
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gym.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="grid place-items-center rounded-xl border border-white/15 px-4 text-xl active:bg-white/10"
                  aria-label={`Χάρτης για ${gym.name}`}
                >
                  🗺️
                </a>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <TrialBooking
        resultId={r.id}
        programs={picks.map(({ cls, gym, program }) => ({
          id: cls.id,
          title: `${program.title} · ${gym.name}`,
          schedule: `${cls.days.join("/")} ${cls.time !== "—" ? cls.time : ""} · ${gym.area}`,
        }))}
        note={PLATFORM.trialNote}
      />

      <div className="grid gap-3">
        <ShareButton />
        <Link href="/gyms" className="btn-ghost">
          Όλα τα γυμναστήρια
        </Link>
        <Link href="/assessment" className="py-2 text-center text-white/50">
          Κάνε το τεστ ξανά
        </Link>
      </div>
    </div>
  );
}

function Badge({ children, tone }: { children: React.ReactNode; tone?: "hot" }) {
  return (
    <span className={`rounded-md px-2.5 py-1 ${tone === "hot" ? "bg-blood/20 text-red-200" : "bg-white/[0.06] text-white/80"}`}>
      {children}
    </span>
  );
}
