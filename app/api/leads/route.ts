import { NextResponse } from "next/server";
import { getProgram } from "@/lib/catalog";
import { newId, saveLead } from "@/lib/store";

export const dynamic = "force-dynamic";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = str(body?.name, 80);
  const phone = str(body?.phone, 30);
  const programId = str(body?.programId, 40);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2) return NextResponse.json({ error: "Γράψε το όνομά σου." }, { status: 400 });
  if (digits.length < 10 || digits.length > 15) return NextResponse.json({ error: "Γράψε ένα έγκυρο κινητό (10 ψηφία)." }, { status: 400 });
  if (!getProgram(programId)) return NextResponse.json({ error: "Διάλεξε τμήμα." }, { status: 400 });

  const lead = {
    id: newId(),
    resultId: str(body?.resultId, 20) || undefined,
    programId,
    name,
    phone,
    preferredTime: str(body?.preferredTime, 60) || undefined,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveLead(lead);
  } catch (err) {
    console.error("[leads] save failed:", err);
    return NextResponse.json({ error: "Κάτι πήγε στραβά. Δοκίμασε ξανά." }, { status: 500 });
  }
  return NextResponse.json({ ok: true, id: lead.id });
}
