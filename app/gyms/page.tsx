import Link from "next/link";
import { getProgram } from "@/lib/catalog";
import { getDirectory } from "@/lib/directory";
import { AREAS, LEVEL_EL } from "@/lib/mockData";
import { Logo } from "@/app/components/Logo";

export const dynamic = "force-dynamic";

export const metadata = { title: "Γυμναστήρια — martiAI" };

const AGE_EL: Record<string, string> = { adult: "Ενήλικες", teen: "Έφηβοι", kid: "Παιδιά", little: "Μικρά" };

export default async function GymsPage() {
  const dir = await getDirectory();
  const gyms = [...dir.gyms].sort((a, b) => AREAS.indexOf(a.area) - AREAS.indexOf(b.area) || b.rating - a.rating);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <header className="flex items-center justify-between">
        <Logo />
        <Link href="/assessment" className="rounded-full bg-blood px-4 py-2 font-display text-sm font-bold uppercase text-white">
          Κάνε το τεστ
        </Link>
      </header>

      <section className="space-y-2">
        <p className="kicker">Θεσσαλονίκη</p>
        <h1 className="h-display text-[2.4rem]">{gyms.length} γυμναστήρια</h1>
        <p className="text-white/60">
          {dir.classes.length} τμήματα σε {new Set(dir.classes.map((c) => c.programId)).size} αθλήματα. Πρώτο μάθημα δωρεάν παντού.
        </p>
      </section>

      <ul className="flex flex-col gap-4">
        {gyms.map((gym) => {
          const classes = dir.classes.filter((c) => c.gymId === gym.id);
          const disciplines = [...new Set(classes.map((c) => getProgram(c.programId)?.title).filter(Boolean))];
          return (
            <li key={gym.id} id={gym.id} className="card scroll-mt-4 p-5 target:border-blood">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold leading-tight">{gym.name}</h2>
                  <p className="mt-1 text-sm text-white/55">
                    📍 {gym.area} · {gym.address}
                  </p>
                </div>
                <span className="shrink-0 text-right">
                  <span className="block font-display text-xl font-bold text-amber-300">★ {gym.rating.toFixed(1)}</span>
                  <span className="block text-xs text-white/45">{gym.reviews} κριτικές</span>
                </span>
              </div>

              <p className="mt-3 text-white/80">{gym.description}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {disciplines.map((d) => (
                  <span key={d} className="rounded-md bg-blood/15 px-2 py-0.5 text-sm text-red-200">
                    {d}
                  </span>
                ))}
                {gym.tags.map((t) => (
                  <span key={t} className="rounded-md bg-white/[0.06] px-2 py-0.5 text-sm text-white/70">
                    {t}
                  </span>
                ))}
              </div>

              <details className="mt-4 rounded-xl bg-white/[0.04]">
                <summary className="cursor-pointer select-none px-4 py-3 font-semibold">Πρόγραμμα ({classes.length} τμήματα)</summary>
                <ul className="divide-y divide-white/5 px-4 pb-2">
                  {classes.map((c) => {
                    const p = getProgram(c.programId);
                    const coach = dir.coaches.find((x) => x.id === c.coachId);
                    return (
                      <li key={c.id} className="py-3 text-sm">
                        <div className="flex justify-between gap-2">
                          <span className="font-semibold">
                            {p?.emoji} {p?.title}
                          </span>
                          <span className="shrink-0 text-white/70">{c.priceMonth}€/μήνα</span>
                        </div>
                        <div className="mt-0.5 text-white/55">
                          {c.days.join("/")} {c.time !== "—" ? c.time : ""} · {LEVEL_EL[c.level]} · {c.ages.map((a) => AGE_EL[a]).join(", ")}
                        </div>
                        {coach && <div className="text-white/45">👤 {coach.name}</div>}
                      </li>
                    );
                  })}
                </ul>
              </details>

              <p className="mt-3 text-sm text-white/45">Παροχές: {gym.amenities.join(" · ")}</p>
            </li>
          );
        })}
      </ul>

      <p className="text-center text-xs text-white/35">Τα γυμναστήρια και τα στοιχεία τους είναι εικονικά (demo).</p>
    </div>
  );
}
