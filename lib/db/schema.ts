import { jsonb, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const useCases = pgTable("use_cases", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  data: jsonb("data").notNull(),
});

export const assessments = pgTable("assessments", {
  id: text("id").primaryKey(),
  answers: jsonb("answers").notNull(),
  top5: jsonb("top5").notNull(),
  picks: jsonb("picks").notNull(),
  summary: text("summary").notNull(),
  source: text("source").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
