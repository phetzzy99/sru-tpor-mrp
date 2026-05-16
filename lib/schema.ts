import {
  pgTable,
  serial,
  integer,
  text,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const meeting = pgTable("meeting", {
  id: integer("id").primaryKey().default(1),
  badgeText: text("badge_text").notNull(),
  titleLine1: text("title_line1").notNull(),
  titleLine2: text("title_line2").notNull(),
  subtitle: text("subtitle").notNull(),
  venueLine: text("venue_line").notNull(),
  heroImageUrl: text("hero_image_url").notNull(),
  aboutImageUrl: text("about_image_url").notNull(),
  aboutTitle: text("about_title").notNull(),
  aboutBody: text("about_body").notNull(),
  participantStat: text("participant_stat").notNull(),
  durationStat: text("duration_stat").notNull(),
  scheduleNote: text("schedule_note").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const downloads = pgTable("downloads", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  url: text("url").notNull(),
  icon: text("icon").notNull().default("folder-open"),
  buttonLabel: text("button_label").notNull(),
  colorTheme: text("color_theme").notNull().default("blue"),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const scheduleDays = pgTable("schedule_days", {
  id: serial("id").primaryKey(),
  dateLabel: text("date_label").notNull(),
  icon: text("icon").notNull().default("calendar-day"),
  colorTheme: text("color_theme").notNull().default("primary"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const scheduleItems = pgTable("schedule_items", {
  id: serial("id").primaryKey(),
  dayId: integer("day_id")
    .notNull()
    .references(() => scheduleDays.id, { onDelete: "cascade" }),
  time: text("time").notNull(),
  description: text("description").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const location = pgTable("location", {
  id: integer("id").primaryKey().default(1),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  intro: text("intro").notNull(),
  address: text("address").notNull(),
  phone: text("phone").notNull(),
  travelInfo: text("travel_info").notNull(),
  mapsUrl: text("maps_url").notNull(),
  mapImageUrl: text("map_image_url").notNull(),
  contactEmail: text("contact_email").notNull(),
  contactWebsite: text("contact_website").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Meeting = typeof meeting.$inferSelect;
export type Download = typeof downloads.$inferSelect;
export type ScheduleDay = typeof scheduleDays.$inferSelect;
export type ScheduleItem = typeof scheduleItems.$inferSelect;
export type Location = typeof location.$inferSelect;
