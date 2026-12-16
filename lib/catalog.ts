// Catalog of AI use cases we can recommend. Scoring picks the top 5, Grok picks 3.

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
  tools: string[];
};

export const CATALOG: UseCase[] = [
  {
    id: "support-chatbot",
    title: "Customer support chatbot",
    emoji: "💬",
    summary: "An AI assistant that answers common customer questions 24/7 on your site or WhatsApp.",
    tags: { customers: 3, support: 4, retail: 2, hospitality: 2, education: 1 },
    minTech: 1, minBudget: 1, minData: 1, timeToValue: "weeks",
    tools: ["Intercom Fin", "Tidio", "Chatbase"],
  },
  {
    id: "faq-replies",
    title: "AI-drafted email & DM replies",
    emoji: "✉️",
    summary: "Draft replies to customer emails and messages in seconds, you review and send.",
    tags: { customers: 3, support: 3, solo: 2, small: 1, services: 1 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    tools: ["ChatGPT / Grok", "Gmail Gemini", "Superhuman"],
  },
  {
    id: "social-content",
    title: "Social media content engine",
    emoji: "📱",
    summary: "Generate a month of posts, captions and images from a few product photos and ideas.",
    tags: { marketing: 4, content: 3, retail: 2, hospitality: 2, solo: 1, small: 1 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    tools: ["Canva Magic Studio", "Grok", "Buffer AI"],
  },
  {
    id: "product-descriptions",
    title: "Product descriptions & SEO",
    emoji: "🛍️",
    summary: "Write and translate product pages and SEO copy in bulk from your catalog.",
    tags: { retail: 4, marketing: 2, content: 2 },
    minTech: 0, minBudget: 0, minData: 1, timeToValue: "days",
    tools: ["Shopify Magic", "ChatGPT / Grok", "Jasper"],
  },
  {
    id: "document-processing",
    title: "Invoice & document extraction",
    emoji: "🧾",
    summary: "Turn invoices, receipts and forms into structured data automatically.",
    tags: { documents: 4, admin: 4, services: 2, operations: 2, health: 1 },
    minTech: 1, minBudget: 1, minData: 0, timeToValue: "weeks",
    tools: ["Rossum", "Docparser", "Google Document AI"],
  },
  {
    id: "meeting-notes",
    title: "Meeting notes & follow-ups",
    emoji: "📝",
    summary: "Record calls, get summaries, action items and follow-up emails automatically.",
    tags: { services: 3, sales: 2, team: 2, small: 1, admin: 2 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    tools: ["Otter", "Fireflies", "Granola"],
  },
  {
    id: "lead-scoring",
    title: "Lead scoring & outreach",
    emoji: "🎯",
    summary: "Rank incoming leads and draft personalised outreach so you call the right people first.",
    tags: { sales: 4, services: 2, team: 1, data: 1 },
    minTech: 1, minBudget: 1, minData: 2, timeToValue: "weeks",
    tools: ["HubSpot AI", "Apollo", "Clay"],
  },
  {
    id: "smart-booking",
    title: "Smart booking assistant",
    emoji: "📅",
    summary: "Let customers book, reschedule and get reminders through an AI assistant.",
    tags: { scheduling: 4, customers: 2, health: 3, hospitality: 3 },
    minTech: 0, minBudget: 1, minData: 1, timeToValue: "weeks",
    tools: ["Calendly AI", "Fresha", "Cal.com + AI agent"],
  },
  {
    id: "reporting-copilot",
    title: "Ask-your-data reporting",
    emoji: "📊",
    summary: "Ask questions about sales and operations in plain language and get charts back.",
    tags: { data: 4, reporting: 4, operations: 2, team: 1 },
    minTech: 1, minBudget: 1, minData: 1, timeToValue: "weeks",
    tools: ["Julius AI", "Power BI Copilot", "Google Sheets Gemini"],
  },
  {
    id: "demand-forecast",
    title: "Demand & stock forecasting",
    emoji: "📦",
    summary: "Predict demand to order the right stock and cut waste.",
    tags: { operations: 4, retail: 2, hospitality: 2, data: 3 },
    minTech: 2, minBudget: 2, minData: 2, timeToValue: "months",
    tools: ["Inventory Planner", "Custom ML model"],
  },
  {
    id: "knowledge-base",
    title: "Internal knowledge assistant",
    emoji: "🧠",
    summary: "An assistant trained on your docs and procedures that answers staff questions.",
    tags: { team: 3, documents: 2, education: 2, health: 1, operations: 1 },
    minTech: 1, minBudget: 1, minData: 1, timeToValue: "weeks",
    tools: ["Notion AI", "Glean", "Custom RAG"],
  },
  {
    id: "course-content",
    title: "Course & training material generator",
    emoji: "🎓",
    summary: "Turn your expertise into lessons, quizzes and handouts in a fraction of the time.",
    tags: { education: 4, content: 3, marketing: 1 },
    minTech: 0, minBudget: 0, minData: 0, timeToValue: "days",
    tools: ["ChatGPT / Grok", "Gamma", "Synthesia"],
  },
];

export function getUseCase(id: string): UseCase | undefined {
  return CATALOG.find((u) => u.id === id);
}
