import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
  // Only manage these tables; anything else in the database is left alone.
  tablesFilter: ["programs", "gyms", "coaches", "gym_classes", "quiz_results", "leads"],
});
