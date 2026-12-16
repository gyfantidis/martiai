// Turns discipline scores into concrete offers: a class at a gym, ranked for this person.
import { getProgram, type AgeGroup, type Program } from "./catalog";
import { NEIGHBOURS, type Area, type Coach, type Gym, type GymClass } from "./mockData";
import { findOption, type Answers } from "./questions";
import { scorePrograms } from "./scoring";
import { indexDirectory, type Directory } from "./directory";

export type Offer = {
  cls: GymClass;
  gym: Gym;
  coach?: Coach;
  program: Program;
  score: number; // 0-100
  matched: string[];
  warnings: string[];
};

type Slot = "morning" | "noon" | "afternoon" | "evening" | "weekend";

function slotsOf(c: GymClass): Slot[] | "flexible" {
  if (!/^\d{1,2}:\d{2}$/.test(c.time)) return "flexible"; // private, by appointment
  const h = Number(c.time.split(":")[0]);
  const slots: Slot[] = [];
  if (c.days.some((d) => d.startsWith("Σαβ") || d.startsWith("Κυρ"))) slots.push("weekend");
  if (c.days.some((d) => !d.startsWith("Σαβ") && !d.startsWith("Κυρ"))) {
    slots.push(h < 12 ? "morning" : h < 17 ? "noon" : h < 20 ? "afternoon" : "evening");
  }
  return slots;
}

export function rankOffers(answers: Answers, dir: Directory, limit = 6): Offer[] {
  const age = (answers.who ?? "adult") as AgeGroup;
  const area = answers.area as Area | "any" | undefined;
  const time = answers.time as Slot | "any" | undefined;
  const experience = findOption("experience", answers.experience)?.level ?? 0;

  const disciplines = new Map(scorePrograms(answers).map((s) => [s.program.id, s]));
  const { gymById, coachById } = indexDirectory(dir);

  const offers: Offer[] = [];
  for (const cls of dir.classes) {
    const d = disciplines.get(cls.programId);
    const gym = gymById.get(cls.gymId);
    const program = getProgram(cls.programId);
    if (!d || !gym || !program || !cls.ages.includes(age) || d.score < 25) continue;

    let s = 0.6 * d.score;
    const matched = [...d.matched];
    const warnings = [...d.warnings];

    if (!area || area === "any") s += 12;
    else if (gym.area === area) { s += 25; matched.push(`στην περιοχή του (${gym.area})`); }
    else if (NEIGHBOURS[area]?.includes(gym.area)) { s += 12; matched.push(`κοντά (${gym.area})`); }
    else warnings.push(`μακριά (${gym.area})`);

    const slots = slotsOf(cls);
    if (!time || time === "any" || slots === "flexible") s += 10;
    else if (slots.includes(time)) { s += 20; matched.push("ταιριάζει η ώρα"); }
    else { s -= 5; warnings.push("άλλη ώρα από αυτή που θέλει"); }

    if (cls.level === "advanced" && experience < 2) { s -= 30; warnings.push("τμήμα προχωρημένων"); }
    if (cls.level === "beginner" && experience === 0) { s += 8; matched.push("τμήμα αρχαρίων"); }
    s += (gym.rating - 4.5) * 15;
    if (cls.spots <= 3) warnings.push(`μόνο ${cls.spots} θέσεις`);

    offers.push({ cls, gym, coach: coachById.get(cls.coachId), program, score: s, matched, warnings });
  }

  offers.sort((a, b) => b.score - a.score || a.cls.id.localeCompare(b.cls.id));

  // Keep variety: at most 2 classes per discipline and 2 per gym.
  const perProgram = new Map<string, number>();
  const perGym = new Map<string, number>();
  const picked: Offer[] = [];
  for (const o of offers) {
    if ((perProgram.get(o.program.id) ?? 0) >= 2 || (perGym.get(o.gym.id) ?? 0) >= 2) continue;
    picked.push(o);
    perProgram.set(o.program.id, (perProgram.get(o.program.id) ?? 0) + 1);
    perGym.set(o.gym.id, (perGym.get(o.gym.id) ?? 0) + 1);
    if (picked.length === limit) break;
  }

  const max = Math.max(1, ...picked.map((o) => o.score));
  return picked.map((o) => ({ ...o, score: Math.max(0, Math.round((o.score / max) * 100)) }));
}
