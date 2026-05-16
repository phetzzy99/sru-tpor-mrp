"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { scheduleDays, scheduleItems } from "@/lib/schema";
import { requireAuth } from "@/lib/auth";

function str(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}
function int(fd: FormData, key: string, fallback = 0) {
  const v = parseInt(str(fd, key), 10);
  return Number.isFinite(v) ? v : fallback;
}

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/schedule");
}

export async function createDay(fd: FormData) {
  await requireAuth();
  await db.insert(scheduleDays).values({
    dateLabel: str(fd, "dateLabel") || "วันใหม่",
    icon: str(fd, "icon") || "calendar-day",
    colorTheme: str(fd, "colorTheme") || "primary",
    sortOrder: int(fd, "sortOrder", 100),
  });
  revalidate();
}

export async function updateDay(fd: FormData) {
  await requireAuth();
  const id = int(fd, "id");
  if (!id) return;
  await db
    .update(scheduleDays)
    .set({
      dateLabel: str(fd, "dateLabel"),
      icon: str(fd, "icon") || "calendar-day",
      colorTheme: str(fd, "colorTheme") || "primary",
      sortOrder: int(fd, "sortOrder", 0),
    })
    .where(eq(scheduleDays.id, id));
  revalidate();
}

export async function deleteDay(fd: FormData) {
  await requireAuth();
  const id = int(fd, "id");
  if (!id) return;
  await db.delete(scheduleDays).where(eq(scheduleDays.id, id));
  revalidate();
}

export async function createItem(fd: FormData) {
  await requireAuth();
  const dayId = int(fd, "dayId");
  if (!dayId) return;
  await db.insert(scheduleItems).values({
    dayId,
    time: str(fd, "time"),
    description: str(fd, "description"),
    sortOrder: int(fd, "sortOrder", 100),
  });
  revalidate();
}

export async function updateItem(fd: FormData) {
  await requireAuth();
  const id = int(fd, "id");
  if (!id) return;
  await db
    .update(scheduleItems)
    .set({
      time: str(fd, "time"),
      description: str(fd, "description"),
      sortOrder: int(fd, "sortOrder", 0),
    })
    .where(eq(scheduleItems.id, id));
  revalidate();
}

export async function deleteItem(fd: FormData) {
  await requireAuth();
  const id = int(fd, "id");
  if (!id) return;
  await db.delete(scheduleItems).where(eq(scheduleItems.id, id));
  revalidate();
}
