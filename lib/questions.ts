// The quiz: what we ask a visitor before recommending martial arts programs.
// Choice options carry tags (matched against program tags) and/or levels (ordinal answers).

export type Option = {
  value: string;
  label: string;
  emoji?: string;
  tags?: string[];
  level?: number;
};

export type Question =
  | { kind: "choice"; id: string; title: string; hint?: string; options: Option[] }
  | { kind: "text"; id: string; title: string; hint?: string; placeholder: string; maxLength: number; examples: string[] };

export const ABOUT_MAX = 300;

export const QUESTIONS: Question[] = [
  {
    kind: "choice",
    id: "who",
    title: "Για ποιον ψάχνεις;",
    options: [
      { value: "adult", emoji: "🧑", label: "Για μένα (18+)" },
      { value: "teen", emoji: "🧑‍🎓", label: "Για έφηβο (13–17)" },
      { value: "kid", emoji: "🧒", label: "Για παιδί (8–12)" },
      { value: "little", emoji: "👶", label: "Για μικρό παιδί (4–7)" },
    ],
  },
  {
    kind: "choice",
    id: "goal",
    title: "Ποιος είναι ο κύριος στόχος;",
    hint: "Διάλεξε τον πιο σημαντικό.",
    options: [
      { value: "selfdefense", emoji: "🛡️", label: "Αυτοάμυνα & ασφάλεια", tags: ["selfdefense"] },
      { value: "fitness", emoji: "🔥", label: "Φυσική κατάσταση & αδυνάτισμα", tags: ["fitness"] },
      { value: "compete", emoji: "🏆", label: "Αγώνες & πρωταθλήματα", tags: ["compete"] },
      { value: "discipline", emoji: "🥋", label: "Πειθαρχία & αυτοπεποίθηση", tags: ["discipline"] },
      { value: "stress", emoji: "😮‍💨", label: "Εκτόνωση & λιγότερο άγχος", tags: ["stress", "fitness"] },
      { value: "skill", emoji: "🎯", label: "Τεχνική & να μάθω μια τέχνη σωστά", tags: ["skill"] },
    ],
  },
  {
    kind: "choice",
    id: "style",
    title: "Τι σε τραβάει περισσότερο;",
    options: [
      { value: "striking", emoji: "🥊", label: "Χτυπήματα: γροθιές & κλωτσιές", tags: ["striking"] },
      { value: "grappling", emoji: "🤼", label: "Πάλη: λαβές, ρίψεις, έδαφος", tags: ["grappling"] },
      { value: "mixed", emoji: "⚔️", label: "Λίγο απ' όλα", tags: ["striking", "grappling", "mixed"] },
      { value: "unsure", emoji: "🤷", label: "Δεν ξέρω ακόμα" },
    ],
  },
  {
    kind: "choice",
    id: "contact",
    title: "Πόση επαφή είσαι άνετος να έχεις;",
    options: [
      { value: "none", emoji: "🫧", label: "Καθόλου: μόνο σάκος & τεχνική", level: 0 },
      { value: "light", emoji: "🤝", label: "Ελαφριά, με προστατευτικά", level: 1 },
      { value: "full", emoji: "💥", label: "Κανονικό sparring, χωρίς πρόβλημα", level: 2 },
    ],
  },
  {
    kind: "choice",
    id: "experience",
    title: "Έχεις κάνει πολεμικές τέχνες;",
    options: [
      { value: "none", emoji: "🌱", label: "Ποτέ", level: 0 },
      { value: "some", emoji: "🌿", label: "Λίγο, κάποτε", level: 1 },
      { value: "solid", emoji: "🌳", label: "Ναι, πάνω από 2 χρόνια", level: 2 },
    ],
  },
  {
    kind: "choice",
    id: "fitness",
    title: "Πώς είναι η φυσική κατάσταση σήμερα;",
    options: [
      { value: "low", emoji: "🛋️", label: "Χαμηλή, ξεκινάω από το μηδέν", level: 0 },
      { value: "mid", emoji: "🚶", label: "Μέτρια, κινούμαι πού και πού", level: 1 },
      { value: "high", emoji: "🏃", label: "Καλή, προπονούμαι τακτικά", level: 2 },
    ],
  },
  {
    kind: "choice",
    id: "frequency",
    title: "Πόσες φορές την εβδομάδα μπορείς να έρθεις;",
    options: [
      { value: "1", emoji: "1️⃣", label: "1–2 φορές", level: 0 },
      { value: "3", emoji: "3️⃣", label: "3 φορές", level: 1 },
      { value: "4", emoji: "🔥", label: "4+ φορές", level: 2 },
    ],
  },
  {
    kind: "choice",
    id: "area",
    title: "Σε ποια περιοχή σε βολεύει;",
    hint: "Θα προτιμήσουμε γυμναστήρια κοντά σου.",
    options: [
      { value: "Κέντρο", emoji: "🏛️", label: "Κέντρο" },
      { value: "Καλαμαριά", emoji: "⚓", label: "Καλαμαριά" },
      { value: "Τούμπα", emoji: "🏟️", label: "Τούμπα" },
      { value: "Πυλαία–Πανόραμα", emoji: "🌳", label: "Πυλαία – Πανόραμα" },
      { value: "Δυτικά", emoji: "🌇", label: "Δυτικά (Εύοσμος, Σταυρούπολη)" },
      { value: "Θέρμη", emoji: "🏡", label: "Θέρμη" },
      { value: "any", emoji: "🗺️", label: "Δεν με πειράζει" },
    ],
  },
  {
    kind: "choice",
    id: "time",
    title: "Ποια ώρα σε βολεύει;",
    options: [
      { value: "morning", emoji: "🌅", label: "Πρωί (πριν τις 12)" },
      { value: "noon", emoji: "☀️", label: "Μεσημέρι (12–17)" },
      { value: "afternoon", emoji: "🌆", label: "Απόγευμα (17–20)" },
      { value: "evening", emoji: "🌙", label: "Βράδυ (μετά τις 20)" },
      { value: "weekend", emoji: "📅", label: "Σαββατοκύριακο" },
      { value: "any", emoji: "🤸", label: "Ό,τι βρω" },
    ],
  },
  {
    kind: "text",
    id: "about",
    title: "Κάτι ακόμα που πρέπει να ξέρει ο coach;",
    hint: "Τραυματισμοί, ωράρια, φόβοι, στόχοι. Προαιρετικό, αλλά βοηθάει πολύ.",
    placeholder: "π.χ. Δουλεύω ως αργά, μπορώ μόνο βράδια. Έχω ένα θέμα στο γόνατο.",
    maxLength: ABOUT_MAX,
    examples: [
      "Θέλω να χάσω 10 κιλά και να νιώθω ασφαλής το βράδυ",
      "Ο γιος μου είναι ντροπαλός και θέλει να κάνει φίλους",
      "Έκανα καράτε παιδί και θέλω να ξαναρχίσω",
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

export function isChild(answers: Answers): boolean {
  return answers.who !== "adult";
}
