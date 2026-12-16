import Link from "next/link";
import { Logo } from "./components/Logo";
import { CATALOG } from "@/lib/catalog";

const STEPS = [
  { emoji: "👆", title: "8 γρήγορες ερωτήσεις", text: "Με ένα άγγιγμα. Και μία πρόταση για το τι κάνεις." },
  { emoji: "⚖️", title: `Βαθμολογούμε ${CATALOG.length} λύσεις AI`, text: "Με βάση budget, ομάδα, δεδομένα και χρόνο." },
  { emoji: "✨", title: "Το Grok διαλέγει 3", text: "Με εξήγηση, κόστος και πρώτο βήμα για αυτή την εβδομάδα." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-8">
      <header>
        <Logo />
      </header>

      <section className="rise space-y-4 pt-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-sm text-violet-200">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-300" />
          Για μικρές ελληνικές επιχειρήσεις
        </p>
        <h1 className="text-[2.5rem] font-bold leading-[1.05] tracking-tight">
          Οι <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">3 πρώτες νίκες</span>{" "}
          σου με AI, σε 1 λεπτό.
        </h1>
        <p className="text-lg leading-relaxed text-slate-300">
          Χωρίς θεωρίες. Συγκεκριμένα εργαλεία, πόσο κοστίζουν και τι κάνεις από αύριο.
        </p>
      </section>

      <ol className="space-y-3">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="rise flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4"
            style={{ animationDelay: `${120 + i * 80}ms` }}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-800 text-xl">{s.emoji}</span>
            <div>
              <p className="font-semibold">{s.title}</p>
              <p className="text-sm text-slate-400">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="sticky bottom-0 mt-auto space-y-3 pb-1 pt-4">
        <Link
          href="/assessment"
          className="block w-full rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 py-4 text-center text-lg font-semibold text-white shadow-xl shadow-violet-600/30 transition active:scale-[0.98]"
        >
          Ξεκίνα το τεστ →
        </Link>
        <p className="text-center text-sm text-slate-500">Χωρίς εγγραφή · Δωρεάν · ~1 λεπτό</p>
      </div>
    </div>
  );
}
