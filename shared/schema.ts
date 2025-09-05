import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const claims = pgTable("claims", {
  id: varchar("id").primaryKey(),
  slug: text("slug").notNull(), // For stable URLs
  dateISO: text("date_iso").notNull(),
  person: text("person").notNull(),
  roleAtTime: text("role_at_time").notNull(),
  location: text("location").notNull(),
  claimText: text("claim_text").notNull(),
  topicTags: jsonb("topic_tags").$type<string[]>().notNull(),
  tier: text("tier").notNull(), // 'false' | 'misleading' | 'unfounded'
  rebuttalSummary: text("rebuttal_summary").notNull(),
  rebuttalSources: jsonb("rebuttal_sources").$type<Source[]>().notNull(),
  contextSummary: text("context_summary").notNull(),
  relatedActions: jsonb("related_actions").$type<RelatedAction[]>().default([]),
  media: jsonb("media").$type<string[]>().default([]),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const figures = pgTable("figures", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  summary: text("summary").notNull(),
  claimCount: text("claim_count").default("0"),
  topicCounts: jsonb("topic_counts").$type<Record<string, number>>().default({}),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const ladders = pgTable("ladders", {
  id: varchar("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  steps: jsonb("steps").$type<LadderStep[]>().notNull(),
  relatedClaims: jsonb("related_claims").$type<string[]>().default([]),
  createdAt: timestamp("created_at").default(sql`now()`),
});

// Zod schemas for JSON fields
export const sourceSchema = z.object({
  title: z.string(),
  url: z.string(),
  publisher: z.string(),
  published: z.string().optional(),
  type: z.string(),
});

export const relatedActionSchema = z.object({
  dateISO: z.string(),
  action: z.string(),
  sources: z.array(z.string()),
});

export const ladderStepSchema = z.object({
  id: z.string(),
  type: z.enum(['claim', 'action', 'outcome']),
  title: z.string(),
  summary: z.string(),
  dateISO: z.string(),
  sources: z.array(z.string()),
});

export type Source = z.infer<typeof sourceSchema>;
export type RelatedAction = z.infer<typeof relatedActionSchema>;
export type LadderStep = z.infer<typeof ladderStepSchema>;

export const insertClaimSchema = createInsertSchema(claims).omit({
  createdAt: true,
});

export const insertFigureSchema = createInsertSchema(figures).omit({
  createdAt: true,
});

export const insertLadderSchema = createInsertSchema(ladders).omit({
  createdAt: true,
});

export type InsertClaim = z.infer<typeof insertClaimSchema>;
export type InsertFigure = z.infer<typeof insertFigureSchema>;
export type InsertLadder = z.infer<typeof insertLadderSchema>;

export type Claim = typeof claims.$inferSelect;
export type Figure = typeof figures.$inferSelect;
export type Ladder = typeof ladders.$inferSelect;
