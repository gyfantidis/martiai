import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <span className="text-5xl">🥋</span>
      <h1 className="h-display text-3xl">Δεν βρέθηκε</h1>
      <p className="text-white/60">Το αποτέλεσμα ίσως έληξε. Κάνε ξανά το τεστ — παίρνει ένα λεπτό.</p>
      <Link href="/assessment" className="btn-primary mt-2 max-w-xs">
        Ξεκίνα ξανά
      </Link>
    </div>
  );
}
