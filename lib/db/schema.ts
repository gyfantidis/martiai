import { jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";

// The academy's programs, seeded from lib/catalog.ts (npm run db:seed).
export const programs = pgTable("programs", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  data: jsonb("data").notNull(),
});

// One row per completed quiz.
export const quizResults = pgTable("quiz_results", {
  id: text("id").primaryKey(),
  answers: jsonb("answers").notNull(),
  candidates: jsonb("candidates").notNull(), // ranked programs sent to Grok, with scores
  picks: jsonb("picks").notNull(),
  summary: text("summary").notNull(),
  source: text("source").notNull(), // grok | fallback
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

// Free-trial bookings from the results page.
export const leads = pgTable("leads", {
  id: text("id").primaryKey(),
  resultId: text("result_id"),
  programId: text("program_id").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  preferredTime: text("preferred_time"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
