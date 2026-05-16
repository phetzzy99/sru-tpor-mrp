"use client";

import { useFormStatus } from "react-dom";

export function SaveButton({ label = "บันทึก" }: { label?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-primary hover:bg-blue-800 disabled:bg-gray-400 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
    >
      {pending ? "กำลังบันทึก..." : label}
    </button>
  );
}
