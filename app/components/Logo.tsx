import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight lg:gap-2.5 lg:text-xl xl:text-2xl">
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-sm font-bold text-white shadow-lg shadow-violet-500/30 lg:h-10 lg:w-10 lg:rounded-2xl lg:text-base xl:h-11 xl:w-11">
        m
      </span>
      <span>
        marti<span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">AI</span>
      </span>
    </Link>
  );
}
