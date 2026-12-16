import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center lg:gap-6">
      <span className="text-5xl lg:text-7xl">🔍</span>
      <h1 className="text-2xl font-bold lg:text-4xl xl:text-5xl">Δεν βρέθηκε το αποτέλεσμα</h1>
      <p className="text-slate-400 lg:max-w-lg lg:text-lg xl:text-xl">Ίσως έληξε. Κάνε ξανά το τεστ — παίρνει ένα λεπτό.</p>
      <Link
        href="/assessment"
        className="rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 font-semibold text-white lg:px-8 lg:py-4 lg:text-lg"
      >
        Ξεκίνα ξανά
      </Link>
    </div>
  );
}
