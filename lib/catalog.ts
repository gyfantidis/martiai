// Catalog of AI use cases we can recommend. Scoring ranks them, Grok picks 3 of the top 7.

export type UseCase = {
  id: string;
  title: string;
  emoji: string;
  summary: string;
  tags: Record<string, number>; // tag -> weight
  minTech: number; // 0 low, 1 medium, 2 high
  minBudget: number; // 0 <€50, 1 €50–500, 2 €500+
  minData: number; // 0 paper, 1 sheets, 2 software, 3 rich
  timeToValue: "days" | "weeks" | "months";
  cost: string; // typical monthly cost, shown as-is
  setup: string; // typical setup effort, shown as-is
  hours: number; // rough hours saved per week, used by the fallback
  risk: string; // what to watch out for, used by the fallback
  tools: string[];
};

export const TIME_TO_VALUE_EL: Record<UseCase["timeToValue"], string> = {
  days: "σε λίγες μέρες",
  weeks: "σε λίγες εβδομάδες",
  months: "σε λίγους μήνες",
};

export const CATALOG: UseCase[] = [
  {
    id: "support-chatbot",
    title: "Chatbot εξυπηρέτησης πελατών",
    emoji: "💬",
    summary: "Ένας AI βοηθός που απαντά 24/7 στις συχνές ερωτήσεις πελατών στο site, στο Viber ή στο WhatsApp.",
    tags: { customers: 3, support: 4, retail: 2, hospitality: 2, education: 1 },
    minTech: 1, minBudget: 1, minData: 1, timeToValue: "weeks",
    cost: "30–150€/μήνα", setup: "1–2 εβδομάδες", hours: 6,
    risk: "Δώσε του μόνο σωστές, ενημερωμένες πληροφορίες και πάντα επιλογή «μίλα με άνθρωπο».",
    tools: ["Chatbase", "Tidio", "ManyChat (Viber/Messenger)"],
  },
  {
    id: "faq-replies",
    title: "Έτοιμες απαντήσεις σε email & μηνύματα",
    emoji: "✉️",
    summary: "Το AI γράφει την απάντηση σε email και μηνύματα πελατών σε δευτερόλεπτα· εσύ την ελέγχεις και πατάς αποστολή.",
    tags: { customers: 3, support: 3, solo: 2, small: 1, services: 1 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    cost: "0–20€/μήνα", setup: "1 απόγευμα", hours: 4,
    risk: "Διάβαζε πάντα την απάντηση πριν φύγει, ειδικά για τιμές και διαθεσιμότητα.",
    tools: ["Grok / ChatGPT", "Gmail με Gemini", "Outlook Copilot"],
  },
  {
    id: "social-content",
    title: "Μηχανή περιεχομένου για social",
    emoji: "📱",
    summary: "Posts, λεζάντες και εικόνες για έναν μήνα από λίγες φωτογραφίες προϊόντων και ιδέες.",
    tags: { marketing: 4, content: 3, retail: 2, hospitality: 2, solo: 1, small: 1 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    cost: "0–15€/μήνα", setup: "1 απόγευμα", hours: 4,
    risk: "Κράτα το δικό σου ύφος· τα γενικόλογα AI posts φαίνονται από μακριά.",
    tools: ["Canva Magic Studio", "Grok", "Meta Business Suite"],
  },
  {
    id: "product-descriptions",
    title: "Περιγραφές προϊόντων & SEO",
    emoji: "🛍️",
    summary: "Περιγραφές, μεταφράσεις και SEO κείμενα για όλο τον κατάλογο του e-shop μαζικά.",
    tags: { retail: 4, marketing: 2, content: 2 },
    minTech: 0, minBudget: 0, minData: 1, timeToValue: "days",
    cost: "0–30€/μήνα", setup: "1–2 μέρες", hours: 5,
    risk: "Έλεγξε τεχνικά χαρακτηριστικά και διαστάσεις· το AI μπορεί να επινοήσει λεπτομέρειες.",
    tools: ["Grok / ChatGPT", "Shopify Magic", "WooCommerce AI plugins"],
  },
  {
    id: "document-processing",
    title: "Αυτόματη ανάγνωση τιμολογίων & παραστατικών",
    emoji: "🧾",
    summary: "Τιμολόγια, αποδείξεις και φόρμες γίνονται αυτόματα δομημένα δεδομένα, έτοιμα για λογιστήριο και myDATA.",
    tags: { documents: 4, admin: 4, services: 2, operations: 2, health: 1 },
    minTech: 1, minBudget: 1, minData: 0, timeToValue: "weeks",
    cost: "30–200€/μήνα", setup: "1–2 εβδομάδες", hours: 6,
    risk: "Ξεκίνα με έλεγχο από άνθρωπο μέχρι να εμπιστευτείς την ακρίβεια.",
    tools: ["Rossum", "Docparser", "Google Document AI"],
  },
  {
    id: "meeting-notes",
    title: "Σημειώσεις συναντήσεων & follow-ups",
    emoji: "📝",
    summary: "Καταγραφή κλήσεων και συναντήσεων με αυτόματη σύνοψη, εκκρεμότητες και email follow-up.",
    tags: { services: 3, sales: 2, team: 2, small: 1, admin: 2 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    cost: "0–20€/μήνα", setup: "1 ώρα", hours: 3,
    risk: "Ζήτα συγκατάθεση πριν καταγράψεις συνομιλία (GDPR).",
    tools: ["Fireflies", "Otter", "Granola"],
  },
  {
    id: "lead-scoring",
    title: "Αξιολόγηση leads & προσωποποιημένο outreach",
    emoji: "🎯",
    summary: "Κατατάσσει τους υποψήφιους πελάτες και γράφει προσωπικά μηνύματα, ώστε να καλείς πρώτα τους σωστούς.",
    tags: { sales: 4, services: 2, team: 1, data: 1 },
    minTech: 1, minBudget: 1, minData: 2, timeToValue: "weeks",
    cost: "50–300€/μήνα", setup: "2–3 εβδομάδες", hours: 5,
    risk: "Χρειάζεται καθαρή λίστα επαφών με συγκατάθεση για marketing.",
    tools: ["HubSpot AI", "Apollo", "Clay"],
  },
  {
    id: "smart-booking",
    title: "Έξυπνες κρατήσεις & υπενθυμίσεις",
    emoji: "📅",
    summary: "Οι πελάτες κλείνουν, αλλάζουν και θυμούνται ραντεβού μόνοι τους, με AI βοηθό και αυτόματα SMS/Viber.",
    tags: { scheduling: 4, customers: 2, health: 3, hospitality: 3 },
    minTech: 0, minBudget: 1, minData: 1, timeToValue: "weeks",
    cost: "20–80€/μήνα", setup: "1 εβδομάδα", hours: 5,
    risk: "Συγχρόνισε με ένα μόνο ημερολόγιο για να μην έχεις διπλοκρατήσεις.",
    tools: ["Fresha", "Calendly", "Cal.com + AI agent"],
  },
  {
    id: "reporting-copilot",
    title: "Ρώτα τα δεδομένα σου στα ελληνικά",
    emoji: "📊",
    summary: "Κάνεις ερωτήσεις για πωλήσεις και έξοδα σε απλή γλώσσα και παίρνεις πίνακες και γραφήματα.",
    tags: { data: 4, reporting: 4, operations: 2, team: 1 },
    minTech: 1, minBudget: 1, minData: 1, timeToValue: "weeks",
    cost: "20–100€/μήνα", setup: "1 εβδομάδα", hours: 3,
    risk: "Οι απαντήσεις είναι τόσο καλές όσο τα δεδομένα· καθάρισε πρώτα τα Excel.",
    tools: ["Google Sheets με Gemini", "Julius AI", "Power BI Copilot"],
  },
  {
    id: "demand-forecast",
    title: "Πρόβλεψη ζήτησης & αποθέματος",
    emoji: "📦",
    summary: "Προβλέπει τη ζήτηση για να παραγγέλνεις σωστές ποσότητες και να πετάς λιγότερα.",
    tags: { operations: 4, retail: 2, hospitality: 2, data: 3 },
    minTech: 2, minBudget: 2, minData: 2, timeToValue: "months",
    cost: "200€+/μήνα", setup: "1–3 μήνες", hours: 4,
    risk: "Θέλει τουλάχιστον έναν χρόνο ιστορικό πωλήσεων για να είναι αξιόπιστο.",
    tools: ["Inventory Planner", "Custom ML μοντέλο"],
  },
  {
    id: "knowledge-base",
    title: "Εσωτερικός βοηθός γνώσης",
    emoji: "🧠",
    summary: "Ένας βοηθός που ξέρει τις διαδικασίες και τα έγγραφά σας και απαντά στις ερωτήσεις του προσωπικού.",
    tags: { team: 3, documents: 2, education: 2, health: 1, operations: 1 },
    minTech: 1, minBudget: 1, minData: 1, timeToValue: "weeks",
    cost: "10–100€/μήνα", setup: "1–2 εβδομάδες", hours: 4,
    risk: "Μην ανεβάζεις ευαίσθητα προσωπικά δεδομένα πελατών ή ασθενών.",
    tools: ["NotebookLM", "Notion AI", "ChatGPT Projects"],
  },
  {
    id: "course-content",
    title: "Δημιουργία εκπαιδευτικού υλικού",
    emoji: "🎓",
    summary: "Μαθήματα, ασκήσεις, κουίζ και σημειώσεις από τη γνώση σου, στο ένα δέκατο του χρόνου.",
    tags: { education: 4, content: 2 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    cost: "0–25€/μήνα", setup: "1 απόγευμα", hours: 5,
    risk: "Έλεγξε την ορθότητα πριν το δώσεις σε μαθητές.",
    tools: ["Grok / ChatGPT", "Gamma", "NotebookLM"],
  },
];

export function getUseCase(id: string): UseCase | undefined {
  return CATALOG.find((u) => u.id === id);
}
