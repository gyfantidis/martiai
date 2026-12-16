"use client";

import { useEffect, useRef, useState } from "react";

type ProgramOption = { id: string; title: string; schedule: string }; // id = class id

export function TrialBooking(props: { resultId: string; programs: ProgramOption[]; note: string }) {
  const [programId, setProgramId] = useState(props.programs[0]?.id ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);

  // Card buttons link to #book-<programId>: preselect it and scroll here.
  useEffect(() => {
    function fromHash() {
      const m = window.location.hash.match(/^#book-(.+)$/);
      if (m && props.programs.some((p) => p.id === m[1])) {
        setProgramId(m[1]);
        ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [props.programs]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) return setError("Γράψε το όνομά σου.");
    if (phone.replace(/\D/g, "").length < 10) return setError("Γράψε ένα έγκυρο κινητό (10 ψηφία).");
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resultId: props.resultId, classId: programId, name, phone, preferredTime }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Κάτι πήγε στραβά.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Κάτι πήγε στραβά.");
      setStatus("idle");
    }
  }

  const selected = props.programs.find((p) => p.id === programId);

  if (status === "done") {
    return (
      <section ref={ref} className="card scroll-mt-4 border-blood/60 p-6 text-center">
        <div className="text-5xl">🥋</div>
        <h2 className="h-display mt-3 text-3xl">Κλείστηκε!</h2>
        <p className="mt-2 text-white/75">
          Σε ευχαριστούμε, {name.trim().split(" ")[0]}. Το γυμναστήριο θα σε πάρει τηλέφωνο για να επιβεβαιώσει το δοκιμαστικό:{" "}
          <strong>{selected?.title}</strong>.
        </p>
        <p className="mt-3 text-sm text-white/50">{props.note}</p>
      </section>
    );
  }

  return (
    <section ref={ref} id="book" className="card scroll-mt-4 p-5">
      <p className="kicker">Δωρεάν</p>
      <h2 className="h-display mt-1 text-3xl">Κλείσε δοκιμαστικό</h2>
      <p className="mt-2 text-sm text-white/55">{props.note}</p>

      <form onSubmit={submit} className="mt-5 space-y-4">
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-white/70">Τμήμα</legend>
          <div className="grid gap-2">
            {props.programs.map((p) => (
              <label
                key={p.id}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
                  programId === p.id ? "border-blood bg-blood/15" : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <span>
                  <span className="block font-semibold">{p.title}</span>
                  <span className="block text-sm text-white/50">{p.schedule}</span>
                </span>
                <input
                  type="radio"
                  name="program"
                  value={p.id}
                  checked={programId === p.id}
                  onChange={() => setProgramId(p.id)}
                  className="h-5 w-5 accent-red-600"
                />
              </label>
            ))}
          </div>
        </fieldset>

        <Field label="Όνομα">
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} className="input" placeholder="π.χ. Μαρία Παπαδοπούλου" />
        </Field>
        <Field label="Κινητό">
          <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" maxLength={30} className="input" placeholder="69xxxxxxxx" />
        </Field>
        <Field label="Πότε σε βολεύει; (προαιρετικό)">
          <input value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} maxLength={60} className="input" placeholder="π.χ. Τρίτη βράδυ" />
        </Field>

        {error && <p className="text-sm text-red-300">{error}</p>}

        <button type="submit" disabled={status === "sending"} className="btn-primary">
          {status === "sending" ? "Στέλνω…" : "Κλείσε το δοκιμαστικό"}
        </button>
        <p className="text-center text-xs text-white/40">Χρησιμοποιούμε το τηλέφωνό σου μόνο για να κανονίσουμε το μάθημα.</p>
      </form>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-white/70">{label}</span>
      {children}
    </label>
  );
}
