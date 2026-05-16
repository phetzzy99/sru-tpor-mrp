"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { meeting } from "@/lib/schema";
import { requireAuth } from "@/lib/auth";

function str(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export async function saveMeeting(_prev: unknown, formData: FormData) {
  await requireAuth();

  const data = {
    badgeText: str(formData, "badgeText"),
    titleLine1: str(formData, "titleLine1"),
    titleLine2: str(formData, "titleLine2"),
    subtitle: str(formData, "subtitle"),
    venueLine: str(formData, "venueLine"),
    heroImageUrl: str(formData, "heroImageUrl"),
    aboutImageUrl: str(formData, "aboutImageUrl"),
    aboutTitle: str(formData, "aboutTitle"),
    aboutBody: str(formData, "aboutBody"),
    participantStat: str(formData, "participantStat"),
    durationStat: str(formData, "durationStat"),
    scheduleNote: str(formData, "scheduleNote"),
    updatedAt: new Date(),
  };

  const existing = await db.select().from(meeting).limit(1);
  if (existing.length) {
    await db.update(meeting).set(data).where(eq(meeting.id, existing[0].id));
  } else {
    await db.insert(meeting).values({ id: 1, ...data });
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/meeting");
  return { ok: true, message: "บันทึกแล้ว" };
}
