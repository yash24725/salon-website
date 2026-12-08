import { date, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const bookingRequests = pgTable("booking_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  service: varchar("service", { length: 24 }).notNull(),
  preferredDate: date("preferred_date", { mode: "string" }).notNull(),
  preferredTime: varchar("preferred_time", { length: 16 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  phone: varchar("phone", { length: 26 }).notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});
