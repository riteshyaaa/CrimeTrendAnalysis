import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const crimes = pgTable("crimes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  crimeType: text("crime_type").notNull(),
  date: timestamp("date").notNull(),
  location: text("location").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  description: text("description").notNull(),
  severity: integer("severity").notNull(),
});

export const insertCrimeSchema = createInsertSchema(crimes).omit({
  id: true,
}).extend({
  date: z.string().or(z.date()),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  severity: z.number().min(1).max(5),
});

export type InsertCrime = z.infer<typeof insertCrimeSchema>;
export type Crime = typeof crimes.$inferSelect;
