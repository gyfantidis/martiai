import Link from "next/link";
import { Logo } from "./components/Logo";
import { CATALOG } from "@/lib/catalog";

const STEPS = [
  { emoji: "👆", title: "8 γρήγορες ερωτήσεις", text: "Με ένα άγγιγμα. Και μία πρόταση για το τι κάνεις." },
  { emoji: "⚖️", title: `Βαθμολογούμε ${CATALOG.length} λύσεις AI`, text: "Με βάση budget, ομάδα, δεδομένα και χρόνο." },
  { emoji: "✨", title: "Το Grok διαλέγει 3", text: "Με εξήγηση, κόστος και πρώτο βήμα για αυτή την εβδομάδα." },
];

function StartCta() {
  return (
    <>
      <Link
        href="/assessment"
        className="block w-full rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 py-4 text-center text-lg font-semibold text-white shadow-xl shadow-violet-600/30 transition active:scale-[0.98] md:hover:brightness-110 lg:py-5 lg:text-xl"
      >
        Ξεκίνα το τεστ →
      </Link>
      <p className="text-center text-sm text-slate-500 lg:text-base">Χωρίς εγγραφή · Δωρεάν · ~1 λεπτό</p>
    </>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:content-center lg:gap-x-16 lg:gap-y-10 xl:gap-x-24 xl:gap-y-12">
      <header className="lg:col-span-2 lg:self-end">
        <Logo />
      </header>

      <section className="rise space-y-4 pt-4 lg:space-y-6 lg:pt-0">
        <p className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-sm text-violet-200 lg:px-4 lg:py-1.5 lg:text-base">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-300" />
          Για μικρές ελληνικές επιχειρήσεις
        </p>
        <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl lg:leading-[1.02] xl:text-7xl">
          Οι <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">3 πρώτες νίκες</span>{" "}
          σου με AI, σε 1 λεπτό.
        </h1>
        <p className="text-lg leading-relaxed text-slate-300 lg:max-w-xl lg:text-xl xl:max-w-2xl xl:text-2xl">
          Χωρίς θεωρίες. Συγκεκριμένα εργαλεία, πόσο κοστίζουν και τι κάνεις από αύριο.
        </p>
        <div className="hidden max-w-md space-y-3 pt-2 lg:block">
          <StartCta />
        </div>
      </section>

      <ol className="space-y-3 lg:space-y-4 lg:self-center">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="rise flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4 lg:gap-5 lg:rounded-3xl lg:p-6 lg:transition lg:hover:border-white/15 lg:hover:bg-white/[0.05] xl:p-7"
            style={{ animationDelay: `${120 + i * 80}ms` }}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-800 text-xl lg:h-12 lg:w-12 lg:text-2xl">
              {s.emoji}
            </span>
            <div>
              <p className="font-semibold lg:text-lg xl:text-xl">{s.title}</p>
              <p className="text-sm text-slate-400 lg:text-base">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="sticky bottom-0 mt-auto space-y-3 pb-1 pt-4 lg:hidden">
        <StartCta />
      </div>
    </div>
  );
}
