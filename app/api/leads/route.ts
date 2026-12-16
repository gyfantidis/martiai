import { NextResponse } from "next/server";
import { getDirectory, indexDirectory } from "@/lib/directory";
import { newId, saveLead } from "@/lib/store";

export const dynamic = "force-dynamic";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const name = str(body?.name, 80);
  const phone = str(body?.phone, 30);
  const classId = str(body?.classId, 40);
  const digits = phone.replace(/\D/g, "");

  if (name.length < 2) return NextResponse.json({ error: "Γράψε το όνομά σου." }, { status: 400 });
  if (digits.length < 10 || digits.length > 15) return NextResponse.json({ error: "Γράψε ένα έγκυρο κινητό (10 ψηφία)." }, { status: 400 });
  const cls = indexDirectory(await getDirectory()).classById.get(classId);
  if (!cls) return NextResponse.json({ error: "Διάλεξε τμήμα." }, { status: 400 });

  const lead = {
    id: newId(),
    resultId: str(body?.resultId, 20) || undefined,
    programId: cls.programId,
    gymId: cls.gymId,
    classId: cls.id,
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
