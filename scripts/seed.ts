/**
 * Seed the database with content matching the original index.html.
 * Run: npm run db:seed
 */
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from "drizzle-orm";
import {
  meeting,
  downloads,
  scheduleDays,
  scheduleItems,
  location,
} from "../lib/schema";
import {
  DEFAULT_MEETING,
  DEFAULT_DOWNLOADS,
  DEFAULT_SCHEDULE,
  DEFAULT_LOCATION,
} from "../lib/defaults";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL not set in environment");

  const client = neon(url);
  const db = drizzle(client);

  console.log("→ Clearing tables...");
  await db.execute(sql`TRUNCATE TABLE schedule_items, schedule_days, downloads, meeting, location RESTART IDENTITY CASCADE`);

  console.log("→ Inserting meeting...");
  await db.insert(meeting).values({
    id: 1,
    badgeText: DEFAULT_MEETING.badgeText,
    titleLine1: DEFAULT_MEETING.titleLine1,
    titleLine2: DEFAULT_MEETING.titleLine2,
    subtitle: DEFAULT_MEETING.subtitle,
    venueLine: DEFAULT_MEETING.venueLine,
    heroImageUrl: DEFAULT_MEETING.heroImageUrl,
    aboutImageUrl: DEFAULT_MEETING.aboutImageUrl,
    aboutTitle: DEFAULT_MEETING.aboutTitle,
    aboutBody: DEFAULT_MEETING.aboutBody,
    participantStat: DEFAULT_MEETING.participantStat,
    durationStat: DEFAULT_MEETING.durationStat,
    scheduleNote: DEFAULT_MEETING.scheduleNote,
  });

  console.log("→ Inserting downloads...");
  for (const d of DEFAULT_DOWNLOADS) {
    await db.insert(downloads).values({
      title: d.title,
      description: d.description,
      url: d.url,
      icon: d.icon,
      buttonLabel: d.buttonLabel,
      colorTheme: d.colorTheme,
      sortOrder: d.sortOrder,
      isActive: d.isActive,
    });
  }

  console.log("→ Inserting schedule days and items...");
  for (const day of DEFAULT_SCHEDULE) {
    const [inserted] = await db
      .insert(scheduleDays)
      .values({
        dateLabel: day.dateLabel,
        icon: day.icon,
        colorTheme: day.colorTheme,
        sortOrder: day.sortOrder,
      })
      .returning({ id: scheduleDays.id });
    for (const item of day.items) {
      await db.insert(scheduleItems).values({
        dayId: inserted.id,
        time: item.time,
        description: item.description,
        sortOrder: item.sortOrder,
      });
    }
  }

  console.log("→ Inserting location...");
  await db.insert(location).values({
    id: 1,
    title: DEFAULT_LOCATION.title,
    subtitle: DEFAULT_LOCATION.subtitle,
    intro: DEFAULT_LOCATION.intro,
    address: DEFAULT_LOCATION.address,
    phone: DEFAULT_LOCATION.phone,
    travelInfo: DEFAULT_LOCATION.travelInfo,
    mapsUrl: DEFAULT_LOCATION.mapsUrl,
    mapImageUrl: DEFAULT_LOCATION.mapImageUrl,
    contactEmail: DEFAULT_LOCATION.contactEmail,
    contactWebsite: DEFAULT_LOCATION.contactWebsite,
  });

  console.log("✔ Seed complete");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
