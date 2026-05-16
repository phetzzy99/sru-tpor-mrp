import { asc, eq } from "drizzle-orm";
import { db, hasDb } from "./db";
import { meeting, downloads, scheduleDays, scheduleItems, location } from "./schema";
import {
  DEFAULT_MEETING,
  DEFAULT_DOWNLOADS,
  DEFAULT_SCHEDULE,
  DEFAULT_LOCATION,
} from "./defaults";
import type { ScheduleDay, ScheduleItem } from "./schema";

export type ScheduleDayWithItems = ScheduleDay & { items: ScheduleItem[] };

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!hasDb) return fallback;
  try {
    return await fn();
  } catch (err) {
    console.error("[data] DB query failed, using fallback:", err);
    return fallback;
  }
}

export async function getMeeting() {
  return safe(async () => {
    const rows = await db.select().from(meeting).limit(1);
    return rows[0] ?? DEFAULT_MEETING;
  }, DEFAULT_MEETING);
}

export async function getDownloads() {
  return safe(async () => {
    const rows = await db
      .select()
      .from(downloads)
      .where(eq(downloads.isActive, true))
      .orderBy(asc(downloads.sortOrder), asc(downloads.id));
    return rows.length ? rows : DEFAULT_DOWNLOADS;
  }, DEFAULT_DOWNLOADS);
}

export async function getAllDownloads() {
  return safe(async () => {
    return db
      .select()
      .from(downloads)
      .orderBy(asc(downloads.sortOrder), asc(downloads.id));
  }, DEFAULT_DOWNLOADS);
}

export async function getSchedule(): Promise<ScheduleDayWithItems[]> {
  return safe(async () => {
    const days = await db
      .select()
      .from(scheduleDays)
      .orderBy(asc(scheduleDays.sortOrder), asc(scheduleDays.id));
    if (!days.length) return DEFAULT_SCHEDULE;
    const items = await db
      .select()
      .from(scheduleItems)
      .orderBy(asc(scheduleItems.sortOrder), asc(scheduleItems.id));
    return days.map((d) => ({
      ...d,
      items: items.filter((i) => i.dayId === d.id),
    }));
  }, DEFAULT_SCHEDULE);
}

export async function getLocation() {
  return safe(async () => {
    const rows = await db.select().from(location).limit(1);
    return rows[0] ?? DEFAULT_LOCATION;
  }, DEFAULT_LOCATION);
}
