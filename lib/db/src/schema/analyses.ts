import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const analysesTable = pgTable("analyses", {
  id: serial("id").primaryKey(),
  inputType: text("input_type").notNull(),
  content: text("content").notNull(),
  contentPreview: text("content_preview").notNull(),
  trustScore: integer("trust_score").notNull(),
  riskLevel: text("risk_level").notNull(),
  indicators: text("indicators").notNull(),
  explanation: text("explanation").notNull(),
  recommendation: text("recommendation").notNull(),
  analyzedAt: timestamp("analyzed_at").notNull().defaultNow(),
});

export const insertAnalysisSchema = createInsertSchema(analysesTable).omit({ id: true, analyzedAt: true });
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;
export type Analysis = typeof analysesTable.$inferSelect;
