// The assessment: what we ask a small business before recommending AI use cases.
// Each option carries tags; lib/scoring.ts matches tags against the catalog.

export type Option = {
  value: string;
  label: string;
  tags?: string[];
  level?: number; // for ordinal questions (data, tech, budget, timeline)
};

export type Question = {
  id: string;
  title: string;
  hint?: string;
  options: Option[];
};

export const QUESTIONS: Question[] = [
  {
    id: "industry",
    title: "What kind of business are you?",
    options: [
      { value: "retail", label: "Retail / e-shop", tags: ["retail", "customers", "marketing"] },
      { value: "hospitality", label: "Hospitality / food", tags: ["hospitality", "customers", "scheduling"] },
      { value: "services", label: "Professional services", tags: ["services", "documents", "sales"] },
      { value: "health", label: "Health / wellness", tags: ["health", "scheduling", "documents"] },
      { value: "manufacturing", label: "Manufacturing / logistics", tags: ["operations", "data"] },
      { value: "education", label: "Education / training", tags: ["education", "content", "customers"] },
    ],
  },
  {
    id: "size",
    title: "How big is the team?",
    options: [
      { value: "solo", label: "Just me", tags: ["solo"], level: 0 },
      { value: "small", label: "2–10 people", tags: ["small"], level: 1 },
      { value: "medium", label: "11–50 people", tags: ["team"], level: 2 },
      { value: "large", label: "50+ people", tags: ["team", "data"], level: 3 },
    ],
  },
  {
    id: "pain",
    title: "Where does most of your time go?",
    hint: "Pick the biggest one.",
    options: [
      { value: "customers", label: "Answering customer questions", tags: ["customers", "support"] },
      { value: "admin", label: "Paperwork & admin", tags: ["documents", "admin"] },
      { value: "marketing", label: "Creating marketing content", tags: ["marketing", "content"] },
      { value: "sales", label: "Finding & following up leads", tags: ["sales"] },
      { value: "reporting", label: "Reports & numbers", tags: ["data", "reporting"] },
      { value: "scheduling", label: "Bookings & scheduling", tags: ["scheduling", "customers"] },
    ],
  },
  {
    id: "data",
    title: "Where does your business data live?",
    options: [
      { value: "paper", label: "Mostly on paper", level: 0 },
      { value: "sheets", label: "Spreadsheets & email", level: 1 },
      { value: "software", label: "A CRM / ERP / booking system", level: 2 },
      { value: "rich", label: "Lots of digital data & APIs", level: 3 },
    ],
  },
  {
    id: "tech",
    title: "How comfortable is the team with tech?",
    options: [
      { value: "low", label: "We keep it simple", level: 0 },
      { value: "medium", label: "We try new apps happily", level: 1 },
      { value: "high", label: "We have a developer", level: 2 },
    ],
  },
  {
    id: "budget",
    title: "Monthly budget for AI tools?",
    options: [
      { value: "low", label: "Under €50", level: 0 },
      { value: "mid", label: "€50–500", level: 1 },
      { value: "high", label: "€500+", level: 2 },
    ],
  },
  {
    id: "timeline",
    title: "When do you want results?",
    options: [
      { value: "week", label: "This week", level: 0 },
      { value: "quarter", label: "This quarter", level: 1 },
      { value: "year", label: "This year", level: 2 },
    ],
  },
];

export type Answers = Record<string, string>;

export function findOption(questionId: string, value: string): Option | undefined {
  return QUESTIONS.find((q) => q.id === questionId)?.options.find((o) => o.value === value);
}

/** Returns an error message, or null if every question has a valid answer. */
export function validateAnswers(input: unknown): string | null {
  if (!input || typeof input !== "object") return "answers must be an object";
  const answers = input as Record<string, unknown>;
  for (const q of QUESTIONS) {
    const v = answers[q.id];
    if (typeof v !== "string" || !findOption(q.id, v)) return `invalid or missing answer for "${q.id}"`;
  }
  return null;
}

/** Human-readable profile, used in the prompt and on the results page. */
export function describeAnswers(answers: Answers): { question: string; answer: string }[] {
  return QUESTIONS.map((q) => ({
    question: q.title,
    answer: findOption(q.id, answers[q.id])?.label ?? "—",
  }));
}
