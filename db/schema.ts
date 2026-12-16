import { index, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const linksTable = pgTable(
  "links",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    clerkUserId: text().notNull(),
    originalUrl: text().notNull(),
    shortCode: text().notNull().unique(),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("links_clerk_user_id_idx").on(table.clerkUserId)],
);

export const clickEventsTable = pgTable(
  "click_events",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    linkId: integer()
      .notNull()
      .references(() => linksTable.id, { onDelete: "cascade" }),
    clickedAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("click_events_link_id_clicked_at_idx").on(table.linkId, table.clickedAt),
  ],
);

export type Link = typeof linksTable.$inferSelect;
export type NewLink = typeof linksTable.$inferInsert;
export type ClickEvent = typeof clickEventsTable.$inferSelect;
export type NewClickEvent = typeof clickEventsTable.$inferInsert;
