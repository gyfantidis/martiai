// The assessment: what we ask a small business before recommending AI use cases.
// Choice options carry tags; lib/scoring.ts matches tags against the catalog.

export type Option = {
  value: string;
  label: string;
  emoji?: string;
  tags?: string[];
  level?: number; // for ordinal questions (data, tech, budget, timeline)
};

export type Question =
  | { kind: "choice"; id: string; title: string; hint?: string; options: Option[] }
  | { kind: "text"; id: string; title: string; hint?: string; placeholder: string; maxLength: number; examples: string[] };

export const ABOUT_MAX = 300;

export const QUESTIONS: Question[] = [
  {
    kind: "choice",
    id: "industry",
    title: "Τι επιχείρηση έχεις;",
    options: [
      { value: "retail", emoji: "🛍️", label: "Λιανική / e-shop", tags: ["retail", "customers", "marketing"] },
      { value: "hospitality", emoji: "🍽️", label: "Εστίαση / τουρισμός", tags: ["hospitality", "customers", "scheduling"] },
      { value: "services", emoji: "💼", label: "Υπηρεσίες / γραφείο", tags: ["services", "documents", "sales"] },
      { value: "health", emoji: "🩺", label: "Υγεία / ευεξία", tags: ["health", "scheduling", "documents"] },
      { value: "manufacturing", emoji: "🏭", label: "Παραγωγή / logistics", tags: ["operations", "data"] },
      { value: "education", emoji: "🎓", label: "Εκπαίδευση / φροντιστήριο", tags: ["education", "content", "customers"] },
    ],
  },
  {
    kind: "choice",
    id: "size",
    title: "Πόσοι είστε στην ομάδα;",
    options: [
      { value: "solo", emoji: "🙋", label: "Μόνο εγώ", tags: ["solo"], level: 0 },
      { value: "small", emoji: "👥", label: "2–10 άτομα", tags: ["small"], level: 1 },
      { value: "medium", emoji: "🏢", label: "11–50 άτομα", tags: ["team"], level: 2 },
      { value: "large", emoji: "🏙️", label: "50+ άτομα", tags: ["team", "data"], level: 3 },
    ],
  },
  {
    kind: "choice",
    id: "pain",
    title: "Πού πάει ο περισσότερος χρόνος σου;",
    hint: "Διάλεξε το μεγαλύτερο.",
    options: [
      { value: "customers", emoji: "💬", label: "Απαντήσεις σε πελάτες", tags: ["customers", "support"] },
      { value: "admin", emoji: "🧾", label: "Χαρτιά, τιμολόγια, γραφειοκρατία", tags: ["documents", "admin"] },
      { value: "marketing", emoji: "📣", label: "Posts & διαφήμιση", tags: ["marketing", "content"] },
      { value: "sales", emoji: "🎯", label: "Εύρεση πελατών & follow-up", tags: ["sales"] },
      { value: "reporting", emoji: "📊", label: "Αναφορές & νούμερα", tags: ["data", "reporting"] },
      { value: "scheduling", emoji: "📅", label: "Ραντεβού & κρατήσεις", tags: ["scheduling", "customers"] },
    ],
  },
  {
    kind: "choice",
    id: "data",
    title: "Πού κρατάς τα στοιχεία της επιχείρησης;",
    options: [
      { value: "paper", emoji: "📒", label: "Κυρίως σε χαρτί", level: 0 },
      { value: "sheets", emoji: "📄", label: "Excel & email", level: 1 },
      { value: "software", emoji: "🖥️", label: "Σε πρόγραμμα (ERP, CRM, κρατήσεων)", level: 2 },
      { value: "rich", emoji: "🔌", label: "Πολλά ψηφιακά δεδομένα & APIs", level: 3 },
    ],
  },
  {
    kind: "choice",
    id: "tech",
    title: "Πόσο άνετοι είστε με την τεχνολογία;",
    options: [
      { value: "low", emoji: "🐢", label: "Τα θέλουμε απλά", level: 0 },
      { value: "medium", emoji: "🚲", label: "Δοκιμάζουμε νέες εφαρμογές", level: 1 },
      { value: "high", emoji: "🚀", label: "Έχουμε developer", level: 2 },
    ],
  },
  {
    kind: "choice",
    id: "budget",
    title: "Μηνιαίο budget για εργαλεία AI;",
    options: [
      { value: "low", emoji: "🪙", label: "Κάτω από 50€", level: 0 },
      { value: "mid", emoji: "💶", label: "50–500€", level: 1 },
      { value: "high", emoji: "💰", label: "500€+", level: 2 },
    ],
  },
  {
    kind: "choice",
    id: "timeline",
    title: "Πότε θέλεις να δεις αποτέλεσμα;",
    options: [
      { value: "week", emoji: "⚡", label: "Μέσα στην εβδομάδα", level: 0 },
      { value: "quarter", emoji: "📆", label: "Μέσα στο τρίμηνο", level: 1 },
      { value: "year", emoji: "🗓️", label: "Μέσα στη χρονιά", level: 2 },
    ],
  },
  {
    kind: "text",
    id: "about",
    title: "Πες μας με δυο λόγια τι κάνεις",
    hint: "Και ποια δουλειά βαριέσαι περισσότερο. Όσο πιο συγκεκριμένα, τόσο καλύτερες προτάσεις.",
    placeholder: "π.χ. Φούρνος στην Καλαμαριά. Χάνω 2 ώρες τη μέρα σε παραγγελίες από Viber.",
    maxLength: ABOUT_MAX,
    examples: [
      "Φούρνος στην Καλαμαριά, παίρνουμε παραγγελίες από Viber",
      "Λογιστικό γραφείο, βάζουμε τιμολόγια στο myDATA με το χέρι",
      "Ενοικιαζόμενα δωμάτια, απαντάω σε email επισκεπτών όλη μέρα",
    ],
  },
];

export const CHOICE_QUESTIONS = QUESTIONS.filter((q): q is Extract<Question, { kind: "choice" }> => q.kind === "choice");

export type Answers = Record<string, string>;

export function findOption(questionId: string, value: string | undefined): Option | undefined {
  if (value === undefined) return undefined;
  return CHOICE_QUESTIONS.find((q) => q.id === questionId)?.options.find((o) => o.value === value);
}

/** Returns an error message, or null if the answers are valid. The text question is optional. */
export function validateAnswers(input: unknown): string | null {
  if (!input || typeof input !== "object") return "answers must be an object";
  const answers = input as Record<string, unknown>;
  for (const q of QUESTIONS) {
    const v = answers[q.id];
    if (q.kind === "choice") {
      if (typeof v !== "string" || !findOption(q.id, v)) return `invalid or missing answer for "${q.id}"`;
    } else if (v !== undefined && (typeof v !== "string" || v.length > q.maxLength)) {
      return `"${q.id}" must be text up to ${q.maxLength} characters`;
    }
  }
  return null;
}

/** Keeps only known answers, trims the free text. */
export function cleanAnswers(input: Record<string, unknown>): Answers {
  const out: Answers = {};
  for (const q of QUESTIONS) {
    const v = input[q.id];
    if (typeof v !== "string") continue;
    const t = q.kind === "text" ? v.replace(/\s+/g, " ").trim().slice(0, q.maxLength) : v;
    if (t) out[q.id] = t;
  }
  return out;
}

/** Human-readable profile of the multiple-choice answers. */
export function describeAnswers(answers: Answers): { question: string; answer: string }[] {
  return CHOICE_QUESTIONS.map((q) => ({
    question: q.title,
    answer: findOption(q.id, answers[q.id])?.label ?? "—",
  }));
}
