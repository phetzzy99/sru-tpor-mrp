"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { location } from "@/lib/schema";
import { requireAuth } from "@/lib/auth";

function str(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}

export async function saveLocation(_prev: unknown, fd: FormData) {
  await requireAuth();
  const data = {
    title: str(fd, "title"),
    subtitle: str(fd, "subtitle"),
    intro: str(fd, "intro"),
    address: str(fd, "address"),
    phone: str(fd, "phone"),
    travelInfo: str(fd, "travelInfo"),
    mapsUrl: str(fd, "mapsUrl"),
    mapImageUrl: str(fd, "mapImageUrl"),
    contactEmail: str(fd, "contactEmail"),
    contactWebsite: str(fd, "contactWebsite"),
    updatedAt: new Date(),
  };
  const existing = await db.select().from(location).limit(1);
  if (existing.length) {
    await db.update(location).set(data).where(eq(location.id, existing[0].id));
  } else {
    await db.insert(location).values({ id: 1, ...data });
  }
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/location");
  return { ok: true, message: "บันทึกแล้ว" };
}
