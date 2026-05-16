"use client";

import { useState } from "react";
import type { Download } from "@/lib/schema";
import {
  createDownload,
  deleteDownload,
  updateDownload,
} from "@/app/admin/_actions/downloads";
import { Field, inputCls } from "@/components/admin/Field";

const COLORS = [
  { value: "blue", label: "ฟ้า (Primary)" },
  { value: "pink", label: "ชมพู" },
  { value: "green", label: "เขียว" },
  { value: "amber", label: "ส้ม/เหลือง" },
];

function DownloadFields({ row }: { row?: Download }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="หัวข้อ">
          <input name="title" defaultValue={row?.title} required className={inputCls} />
        </Field>
        <Field label="ข้อความบนปุ่ม">
          <input
            name="buttonLabel"
            defaultValue={row?.buttonLabel ?? "ดาวน์โหลด"}
            required
            className={inputCls}
          />
        </Field>
      </div>
      <Field label="คำอธิบาย">
        <textarea
          name="description"
          defaultValue={row?.description}
          rows={2}
          className={inputCls}
        />
      </Field>
      <Field
        label="URL (Google Drive หรืออื่นๆ)"
        hint="หากเป็นไฟล์ Drive ต้องตั้งสิทธิ์ Anyone with the link"
      >
        <input
          name="url"
          type="url"
          defaultValue={row?.url}
          placeholder="https://drive.google.com/..."
          className={inputCls}
        />
      </Field>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Field label="ไอคอน (FA)" hint="เช่น folder-open, images, file-pdf">
          <input
            name="icon"
            defaultValue={row?.icon ?? "folder-open"}
            className={inputCls}
          />
        </Field>
        <Field label="ธีมสี">
          <select
            name="colorTheme"
            defaultValue={row?.colorTheme ?? "blue"}
            className={inputCls}
          >
            {COLORS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="ลำดับ" hint="น้อย = บน">
          <input
            name="sortOrder"
            type="number"
            defaultValue={row?.sortOrder ?? 100}
            className={inputCls}
          />
        </Field>
        <Field label="สถานะ">
          <label className="inline-flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              name="isActive"
              defaultChecked={row?.isActive ?? true}
              className="w-4 h-4"
            />
            <span className="text-sm">เปิดแสดง</span>
          </label>
        </Field>
      </div>
    </>
  );
}

function CreateForm() {
  const [open, setOpen] = useState(false);
  async function submit(formData: FormData) {
    await createDownload(undefined, formData);
    setOpen(false);
  }
  return (
    <div>
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="bg-primary hover:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          <i className="fas fa-plus mr-2" /> เพิ่มลิงก์ใหม่
        </button>
      ) : (
        <form
          action={submit}
          className="bg-white rounded-xl border border-primary/40 p-5 space-y-4"
        >
          <h3 className="font-semibold text-gray-800">เพิ่มลิงก์ใหม่</h3>
          <DownloadFields />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-sm text-gray-500 px-4 py-2"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="bg-primary hover:bg-blue-800 text-white text-sm font-medium px-5 py-2 rounded-lg"
            >
              บันทึก
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function EditRow({ row }: { row: Download }) {
  const [open, setOpen] = useState(false);

  async function save(formData: FormData) {
    formData.set("id", String(row.id));
    await updateDownload(undefined, formData);
    setOpen(false);
  }

  async function remove() {
    if (!confirm(`ลบลิงก์ "${row.title}" ?`)) return;
    const fd = new FormData();
    fd.set("id", String(row.id));
    await deleteDownload(fd);
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-primary flex items-center justify-center shrink-0">
            <i className={`fas fa-${row.icon}`} />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-gray-800 truncate">{row.title}</p>
            <p className="text-xs text-gray-500 truncate">
              {row.url || "ยังไม่มี URL"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${row.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}
          >
            {row.isActive ? "แสดง" : "ซ่อน"}
          </span>
          <button
            onClick={() => setOpen((v) => !v)}
            className="text-sm text-primary hover:bg-blue-50 px-3 py-1.5 rounded-lg"
          >
            <i className="fas fa-pen mr-1" /> แก้ไข
          </button>
          <button
            onClick={remove}
            className="text-sm text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg"
          >
            <i className="fas fa-trash" />
          </button>
        </div>
      </div>
      {open ? (
        <form action={save} className="border-t border-gray-100 p-5 space-y-4 bg-gray-50">
          <DownloadFields row={row} />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-sm text-gray-500 px-4 py-2"
            >
              ปิด
            </button>
            <button
              type="submit"
              className="bg-primary hover:bg-blue-800 text-white text-sm font-medium px-5 py-2 rounded-lg"
            >
              บันทึก
            </button>
          </div>
        </form>
      ) : null}
    </div>
  );
}

export default function DownloadsManager({ items }: { items: Download[] }) {
  return (
    <div className="space-y-4">
      <CreateForm />
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-gray-500 bg-white p-6 rounded-xl border border-gray-200 text-center">
            ยังไม่มีลิงก์ดาวน์โหลด คลิก "เพิ่มลิงก์ใหม่" เพื่อเริ่มต้น
          </p>
        ) : (
          items.map((row) => <EditRow key={row.id} row={row} />)
        )}
      </div>
    </div>
  );
}
