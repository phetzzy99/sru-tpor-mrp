"use server";

import { redirect } from "next/navigation";
import { createSession, destroySession, timingSafeEqualStr } from "@/lib/auth";

export type LoginState = { error?: string } | undefined;

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected) {
    return { error: "ระบบยังไม่ได้ตั้ง ADMIN_PASSWORD ใน environment" };
  }
  if (!password) {
    return { error: "กรุณากรอกรหัสผ่าน" };
  }
  if (!timingSafeEqualStr(password, expected)) {
    return { error: "รหัสผ่านไม่ถูกต้อง" };
  }

  await createSession();
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
