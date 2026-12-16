import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-2xl font-bold">Result not found</h1>
      <p className="text-slate-400">It may have expired. Take the assessment again — it takes a minute.</p>
      <Link href="/assessment" className="rounded-2xl bg-violet-500 px-6 py-3 font-semibold">
        Start again
      </Link>
    </div>
  );
}
