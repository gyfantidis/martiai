// Deterministic scoring: same answers -> same ranking, no AI involved.
import { CATALOG, type UseCase } from "./catalog";
import { CHOICE_QUESTIONS, findOption, type Answers } from "./questions";

export type Scored = {
  useCase: UseCase;
  score: number; // 0-100, relative to the best match
  matched: string[]; // why it fits (Greek labels)
  warnings: string[]; // constraints it breaks (Greek)
};

const TAG_LABELS: Record<string, string> = {
  retail: "λιανική",
  hospitality: "εστίαση/τουρισμός",
  services: "υπηρεσίες",
  health: "υγεία",
  operations: "παραγωγή/αποθήκη",
  education: "εκπαίδευση",
  customers: "επικοινωνία με πελάτες",
  support: "εξυπηρέτηση",
  marketing: "marketing",
  content: "περιεχόμενο",
  documents: "έγγραφα/τιμολόγια",
  admin: "γραφειοκρατία",
  sales: "πωλήσεις",
  data: "δεδομένα",
  reporting: "αναφορές",
  scheduling: "ραντεβού/κρατήσεις",
  solo: "μονοπρόσωπη",
  small: "μικρή ομάδα",
  team: "μεγαλύτερη ομάδα",
};

// Words in the free-text answer that hint at a tag (lowercase, accents stripped).
const KEYWORDS: [RegExp, string[]][] = [
  [/viber|whatsapp|messenger|μηνυμ|τηλεφων|ερωτησ|πελατ|email|mail/, ["customers", "support"]],
  [/παραγγελ|order/, ["customers", "operations"]],
  [/τιμολογ|αποδειξ|mydata|λογιστ|παραστατ|χαρτι|γραφειοκρατ|εγγραφ/, ["documents", "admin"]],
  [/instagram|facebook|tiktok|social|post|διαφημ|marketing|αγγελι/, ["marketing", "content"]],
  [/ραντεβου|κρατησ|booking|airbnb|δωματι|τραπεζ/, ["scheduling", "customers"]],
  [/e-?shop|eshop|skroutz|προιον|καταστημα|woocommerce|shopify/, ["retail", "content"]],
  [/αποθηκ|αποθεμα|stock|πρωτ[εη]ς? υλ|σπατα|πεταμ/, ["operations", "data"]],
  [/excel|αναφορ|report|νουμερ|πωλησ|εσοδ|εξοδ/, ["data", "reporting"]],
  [/leads?|προσφορ|νεους πελατ|follow/, ["sales"]],
  [/μαθημ|μαθητ|σεμιναρ|εκπαιδ|φροντιστ/, ["education", "content"]],
  [/συναντησ|meeting|σημειωσ|κλησ/, ["admin", "team"]],
];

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

export function scoreUseCases(answers: Answers): Scored[] {
  // Tags from the answers. "pain" and the free text count double: they say what hurts most.
  const tags: Record<string, number> = {};
  for (const q of CHOICE_QUESTIONS) {
    for (const t of findOption(q.id, answers[q.id])?.tags ?? []) tags[t] = (tags[t] ?? 0) + (q.id === "pain" ? 2 : 1);
  }
  for (const t of tagsFromText(answers.about)) tags[t] = (tags[t] ?? 0) + 2;

  const tech = level(answers, "tech");
  const budget = level(answers, "budget");
  const data = level(answers, "data");
  const timeline = level(answers, "timeline");

  const scored = CATALOG.map((uc) => {
    let raw = 0;
    const matched: string[] = [];
    const warnings: string[] = [];
    for (const [tag, weight] of Object.entries(uc.tags)) {
      if (tags[tag]) {
        raw += weight * tags[tag];
        matched.push(TAG_LABELS[tag] ?? tag);
      }
    }
    if (tech < uc.minTech) { raw -= 4 * (uc.minTech - tech); warnings.push("θέλει περισσότερη τεχνική άνεση"); }
    if (budget < uc.minBudget) { raw -= 4 * (uc.minBudget - budget); warnings.push("πάνω από το budget"); }
    if (data < uc.minData) { raw -= 3 * (uc.minData - data); warnings.push("θέλει περισσότερα ψηφιακά δεδομένα"); }
    if (timeline === 0 && uc.timeToValue === "days") { raw += 3; matched.push("γρήγορο αποτέλεσμα"); }
    if (timeline === 0 && uc.timeToValue === "months") { raw -= 3; warnings.push("αργεί να αποδώσει"); }
    return { useCase: uc, raw, matched, warnings };
  });

  const max = Math.max(1, ...scored.map((s) => s.raw));
  return scored
    .map((s) => ({
      useCase: s.useCase,
      score: Math.max(0, Math.round((s.raw / max) * 100)),
      matched: s.matched,
      warnings: s.warnings,
    }))
    .sort((a, b) => b.score - a.score || a.useCase.id.localeCompare(b.useCase.id));
}

export function topN(answers: Answers, n = 7): Scored[] {
  return scoreUseCases(answers).slice(0, n);
}
