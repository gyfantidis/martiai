import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5" aria-label="martiAI αρχική">
      <span className="grid h-9 w-9 -skew-x-6 place-items-center rounded-lg bg-blood font-display text-lg font-extrabold text-white">
        M
      </span>
      <span className="font-display text-xl font-extrabold uppercase tracking-wide">
        marti<span className="text-blood-light">AI</span>
      </span>
    </Link>
  );
}
