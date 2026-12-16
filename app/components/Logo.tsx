import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-bold text-white shadow-lg shadow-violet-500/30">
        m
      </span>
      <span>
        marti<span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">AI</span>
      </span>
    </Link>
  );
}
