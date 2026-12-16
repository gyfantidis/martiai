import { integer, jsonb, pgTable, real, text, timestamp } from "drizzle-orm/pg-core";

// Martial arts disciplines, seeded from lib/catalog.ts.
export const programs = pgTable("programs", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  data: jsonb("data").notNull(),
});

// Gyms, coaches and their classes, seeded from lib/mockData.ts.
export const gyms = pgTable("gyms", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  area: text("area").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  rating: real("rating").notNull(),
  reviews: integer("reviews").notNull(),
  priceLevel: integer("price_level").notNull(),
  description: text("description").notNull(),
  amenities: jsonb("amenities").notNull(),
  tags: jsonb("tags").notNull(),
});

export const coaches = pgTable("coaches", {
  id: text("id").primaryKey(),
  gymId: text("gym_id").notNull().references(() => gyms.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  rank: text("rank").notNull(),
  years: integer("years").notNull(),
  bio: text("bio").notNull(),
});

export const gymClasses = pgTable("gym_classes", {
  id: text("id").primaryKey(),
  gymId: text("gym_id").notNull().references(() => gyms.id, { onDelete: "cascade" }),
  programId: text("program_id").notNull().references(() => programs.id),
  coachId: text("coach_id").notNull().references(() => coaches.id),
  days: jsonb("days").notNull(), // ["Δευ","Τετ"]
  time: text("time").notNull(), // "19:30"
  durationMin: integer("duration_min").notNull(),
  level: text("level").notNull(), // beginner | all | advanced
  ages: jsonb("ages").notNull(), // ["adult","teen"]
  priceMonth: integer("price_month").notNull(),
  spots: integer("spots").notNull(),
});

// One row per completed quiz.
export const quizResults = pgTable("quiz_results", {
  id: text("id").primaryKey(),
  answers: jsonb("answers").notNull(),
  candidates: jsonb("candidates").notNull(), // ranked classes sent to Grok, with scores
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
  gymId: text("gym_id"),
  classId: text("class_id"),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  preferredTime: text("preferred_time"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
