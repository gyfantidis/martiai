// Deterministic scoring: same answers -> same ranking, no AI involved.
import { CATALOG, type AgeGroup, type Program } from "./catalog";
import { CHOICE_QUESTIONS, findOption, type Answers } from "./questions";

export type Scored = {
  program: Program;
  score: number; // 0-100, relative to the best match
  matched: string[]; // why it fits (Greek labels)
  warnings: string[]; // constraints it breaks (Greek)
};

const TAG_LABELS: Record<string, string> = {
  selfdefense: "αυτοάμυνα",
  fitness: "φυσική κατάσταση",
  compete: "αγώνες",
  discipline: "πειθαρχία/αυτοπεποίθηση",
  stress: "εκτόνωση",
  skill: "τεχνική",
  striking: "χτυπήματα",
  grappling: "πάλη",
  mixed: "συνδυασμός",
  women: "τμήμα γυναικών",
};

// Words in the free-text answer that hint at a tag (lowercase, accents stripped).
const KEYWORDS: [RegExp, string[]][] = [
  [/αυτοαμυν|ασφαλ|επιθεσ|βραδυ|δρομο|κινδυν/, ["selfdefense"]],
  [/κιλα|αδυνατ|χασω|θερμιδ|γυμναστ|φορμα|cardio/, ["fitness"]],
  [/αγων|πρωταθλ|μεταλλι|ρινγκ|ring|fight/, ["compete"]],
  [/ντροπαλ|bullying|μπουλινγκ|πειθαρχ|αυτοπεποιθ|φιλους|συγκεντρ|ενεργητικ|υπερκινητ/, ["discipline"]],
  [/αγχος|στρες|stress|εκτονω|νευρα|ξεσπασ/, ["stress"]],
  [/ξανα|παλια|εκανα|ζωνη|τεχνικ/, ["skill"]],
  [/κλωτσ|γροθ|σακο|μποξ|box|kick/, ["striking"]],
  [/παλη|λαβ|εδαφος|jiu|bjj|judo|τζουντο|wrestl/, ["grappling"]],
  [/γυναικ|κοπελ|μονο γυναικ/, ["women", "selfdefense"]],
];

// Free-text hints that the person needs a gentler program.
const GENTLE = /τραυμα|γονατ|μεση|αυχεν|ωμο|πονο|εγχειρ|κηλη|ηλικια|50|60/;

function normalize(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export function tagsFromText(text: string | undefined): string[] {
  if (!text) return [];
  const t = normalize(text);
  return [...new Set(KEYWORDS.filter(([re]) => re.test(t)).flatMap(([, tags]) => tags))];
}

function level(answers: Answers, questionId: string): number {
  return findOption(questionId, answers[questionId])?.level ?? 0;
}

export function scorePrograms(answers: Answers): Scored[] {
  const age = (answers.who ?? "adult") as AgeGroup;

  // Tags from the answers. The goal counts double, the free text counts double too.
  const tags: Record<string, number> = {};
  for (const q of CHOICE_QUESTIONS) {
    for (const t of findOption(q.id, answers[q.id])?.tags ?? []) tags[t] = (tags[t] ?? 0) + (q.id === "goal" ? 2 : 1);
  }
  for (const t of tagsFromText(answers.about)) tags[t] = (tags[t] ?? 0) + 2;

  const contact = level(answers, "contact");
  const experience = level(answers, "experience");
  const fitness = level(answers, "fitness");
  const gentle = GENTLE.test(normalize(answers.about ?? ""));
  const womenOnly = tags.women !== undefined;

  const scored = CATALOG.filter((p) => p.ages.includes(age)).map((p) => {
    let raw = 1;
    const matched: string[] = [];
    const warnings: string[] = [];
    for (const [tag, weight] of Object.entries(p.tags)) {
      if (tags[tag]) {
        raw += weight * tags[tag];
        matched.push(TAG_LABELS[tag] ?? tag);
      }
    }
    if (womenOnly && p.id === "women-sd") { raw += 8; matched.push(TAG_LABELS.women); }
    if (p.contact > contact) { raw -= 6 * (p.contact - contact); warnings.push("περισσότερη επαφή απ' όση θέλει"); }
    if (!p.beginnerFriendly && experience === 0) { raw -= 6; warnings.push("όχι για αρχάριους"); }
    if (p.intensity > fitness + 1) { raw -= 3; warnings.push("πολύ έντονο για τη φυσική κατάσταση"); }
    if (gentle && p.intensity === 2) { raw -= 4; warnings.push("έντονο, με αναφορά σε τραυματισμό"); }
    if (gentle && p.id === "private") { raw += 4; matched.push("προσαρμογή σε τραυματισμό"); }
    if (experience === 0 && p.beginnerFriendly) matched.push("φιλικό για αρχάριους");
    return { program: p, raw, matched, warnings };
  });

  const max = Math.max(1, ...scored.map((s) => s.raw));
  return scored
    .map((s) => ({
      program: s.program,
      score: Math.max(0, Math.round((s.raw / max) * 100)),
      matched: s.matched,
      warnings: s.warnings,
    }))
    .sort((a, b) => b.score - a.score || a.program.id.localeCompare(b.program.id));
}

export function topN(answers: Answers, n = 6): Scored[] {
  return scorePrograms(answers).slice(0, n);
}
