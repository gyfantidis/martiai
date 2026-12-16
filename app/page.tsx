import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-10">
      <header className="text-lg font-semibold tracking-tight">
        marti<span className="text-violet-400">AI</span>
      </header>

      <section className="space-y-5">
        <h1 className="text-4xl font-bold leading-tight">
          Find your first <span className="text-violet-400">3 AI wins</span> in 60 seconds.
        </h1>
        <p className="text-lg text-slate-300">
          Answer 7 quick questions about your business. We score 12 proven AI use cases and Grok picks the
          three that fit you best — with a first step for this week.
        </p>
      </section>

      <div className="space-y-3">
        <Link
          href="/assessment"
          className="block w-full rounded-2xl bg-violet-500 py-4 text-center text-lg font-semibold text-white shadow-lg shadow-violet-500/30 active:scale-[0.98]"
        >
          Start the assessment
        </Link>
        <p className="text-center text-sm text-slate-500">No sign-up. Takes about a minute.</p>
      </div>
    </div>
  );
}
