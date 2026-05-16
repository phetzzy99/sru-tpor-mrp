"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { downloads } from "@/lib/schema";
import { requireAuth } from "@/lib/auth";

function str(fd: FormData, key: string) {
  return String(fd.get(key) ?? "").trim();
}
function int(fd: FormData, key: string, fallback = 0) {
  const v = parseInt(str(fd, key), 10);
  return Number.isFinite(v) ? v : fallback;
}
function bool(fd: FormData, key: string) {
  return fd.get(key) === "on" || fd.get(key) === "true";
}

function revalidate() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/downloads");
}

export async function createDownload(_prev: unknown, fd: FormData) {
  await requireAuth();
  await db.insert(downloads).values({
    title: str(fd, "title"),
    description: str(fd, "description"),
    url: str(fd, "url"),
    icon: str(fd, "icon") || "folder-open",
    buttonLabel: str(fd, "buttonLabel"),
    colorTheme: str(fd, "colorTheme") || "blue",
    sortOrder: int(fd, "sortOrder", 100),
    isActive: bool(fd, "isActive"),
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  revalidate();
  return { ok: true };
}

export async function updateDownload(_prev: unknown, fd: FormData) {
  await requireAuth();
  const id = int(fd, "id");
  if (!id) return { ok: false, error: "Missing id" };
  await db
    .update(downloads)
    .set({
      title: str(fd, "title"),
      description: str(fd, "description"),
      url: str(fd, "url"),
      icon: str(fd, "icon") || "folder-open",
      buttonLabel: str(fd, "buttonLabel"),
      colorTheme: str(fd, "colorTheme") || "blue",
      sortOrder: int(fd, "sortOrder", 0),
      isActive: bool(fd, "isActive"),
      updatedAt: new Date(),
    })
    .where(eq(downloads.id, id));
  revalidate();
  return { ok: true };
}

export async function deleteDownload(fd: FormData) {
  await requireAuth();
  const id = int(fd, "id");
  if (!id) return;
  await db.delete(downloads).where(eq(downloads.id, id));
  revalidate();
}
