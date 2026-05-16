"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "./actions";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    loginAction,
    undefined,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center text-2xl mb-3">
            <i className="fas fa-lock" />
          </div>
          <h1 className="text-xl font-bold text-gray-800">ระบบจัดการเว็บไซต์</h1>
          <p className="text-sm text-gray-500 mt-1">ทปอ.มรภ. ครั้งที่ 3(187)/2569</p>
        </div>
        <form action={formAction} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">รหัสผ่าน</span>
            <input
              name="password"
              type="password"
              required
              autoFocus
              autoComplete="current-password"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </label>
          {state?.error ? (
            <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 border border-red-200">
              <i className="fas fa-exclamation-circle mr-2" />
              {state.error}
            </div>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="w-full bg-primary hover:bg-blue-800 disabled:bg-gray-400 text-white font-medium py-2.5 rounded-lg transition-colors"
          >
            {pending ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-gray-400">
          <a href="/" className="hover:text-primary">
            ← กลับไปหน้าเว็บ
          </a>
        </p>
      </div>
    </div>
  );
}
