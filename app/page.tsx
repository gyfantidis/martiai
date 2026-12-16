import Link from "next/link";
import { Logo } from "./components/Logo";
import { ACADEMY, CATALOG } from "@/lib/catalog";

const DISCIPLINES = ["BJJ", "Muay Thai", "Boxing", "Krav Maga", "MMA", "Judo", "Karate", "Kickboxing"];

const STEPS = [
  { n: "01", title: "8 γρήγορες ερωτήσεις", text: "Στόχος, επαφή, εμπειρία, διαθεσιμότητα." },
  { n: "02", title: "Ο coach σού διαλέγει 3", text: `Από ${CATALOG.length} τμήματα, με εξήγηση για σένα.` },
  { n: "03", title: "Δωρεάν πρώτο μάθημα", text: "Κλείνεις δοκιμαστικό με ένα άγγιγμα." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <header className="flex items-center justify-between">
        <Logo />
        <span className="text-sm text-white/50">{ACADEMY.city}</span>
      </header>

      <section className="rise space-y-5 pt-2">
        <p className="kicker">Ακαδημία πολεμικών τεχνών</p>
        <h1 className="h-display text-[3.1rem]">
          Βρες το άθλημα
          <br />
          που σου <span className="text-blood-light">ταιριάζει</span>
        </h1>
        <p className="text-lg leading-relaxed text-white/70">
          Για σένα ή για το παιδί σου. Απάντησε σε 8 ερωτήσεις και ο ψηφιακός μας coach σού προτείνει τα 3 καλύτερα
          τμήματα.
        </p>
      </section>

      <div className="-mx-5 overflow-hidden border-y border-white/10 py-3">
        <div className="flex gap-6 whitespace-nowrap px-5 font-display text-lg font-bold uppercase tracking-wide text-white/35">
          {DISCIPLINES.map((d, i) => (
            <span key={d} className={i % 3 === 0 ? "text-blood-light/80" : undefined}>
              {d}
            </span>
          ))}
        </div>
      </div>

      <ol className="space-y-2">
        {STEPS.map((s, i) => (
          <li
            key={s.n}
            className="rise flex items-center gap-4 border-l-2 border-blood py-1 pl-4"
            style={{ animationDelay: `${120 + i * 80}ms` }}
          >
            <span className="font-display text-2xl font-extrabold text-white/25">{s.n}</span>
            <div>
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm text-white/55">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="sticky bottom-0 mt-auto space-y-3 bg-gradient-to-t from-ink via-ink/95 pb-1 pt-6">
        <Link href="/assessment" className="btn-primary">
          Ξεκίνα το τεστ →
        </Link>
        <p className="text-center text-sm text-white/45">~1 λεπτό · Χωρίς εγγραφή · Πρώτο μάθημα δωρεάν</p>
      </div>
    </div>
  );
}
