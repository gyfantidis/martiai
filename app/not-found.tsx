import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <span className="text-5xl">🔍</span>
      <h1 className="text-2xl font-bold">Δεν βρέθηκε το αποτέλεσμα</h1>
      <p className="text-slate-400">Ίσως έληξε. Κάνε ξανά το τεστ — παίρνει ένα λεπτό.</p>
      <Link
        href="/assessment"
        className="rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 font-semibold text-white"
      >
        Ξεκίνα ξανά
      </Link>
    </div>
  );
}
