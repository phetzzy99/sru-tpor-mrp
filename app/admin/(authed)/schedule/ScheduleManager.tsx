"use client";

import { useState } from "react";
import type { ScheduleDayWithItems } from "@/lib/data";
import {
  createDay,
  createItem,
  deleteDay,
  deleteItem,
  updateDay,
  updateItem,
} from "@/app/admin/_actions/schedule";
import { Field, inputCls } from "@/components/admin/Field";

const COLOR_OPTIONS = [
  { value: "primary", label: "Primary (น้ำเงิน)" },
  { value: "secondary", label: "Secondary (ฟ้า)" },
  { value: "accent", label: "Accent (เหลือง)" },
];

function DayCard({ day }: { day: ScheduleDayWithItems }) {
  const [editingDay, setEditingDay] = useState(false);
  const [addingItem, setAddingItem] = useState(false);
  const [editingItem, setEditingItem] = useState<number | null>(null);

  async function saveDay(fd: FormData) {
    fd.set("id", String(day.id));
    await updateDay(fd);
    setEditingDay(false);
  }
  async function removeDay() {
    if (!confirm(`ลบวัน "${day.dateLabel}" (พร้อมรายการทั้งหมด) ?`)) return;
    const fd = new FormData();
    fd.set("id", String(day.id));
    await deleteDay(fd);
  }
  async function addItem(fd: FormData) {
    fd.set("dayId", String(day.id));
    await createItem(fd);
    setAddingItem(false);
  }
  async function saveItem(id: number, fd: FormData) {
    fd.set("id", String(id));
    await updateItem(fd);
    setEditingItem(null);
  }
  async function removeItem(id: number) {
    if (!confirm("ลบรายการนี้?")) return;
    const fd = new FormData();
    fd.set("id", String(id));
    await deleteItem(fd);
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-gray-800">{day.dateLabel}</p>
          <p className="text-xs text-gray-500 mt-0.5">
            สี: {day.colorTheme} • ไอคอน: {day.icon} • ลำดับ: {day.sortOrder}
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => setEditingDay((v) => !v)}
            className="text-sm text-primary hover:bg-blue-50 px-3 py-1.5 rounded-lg"
          >
            <i className="fas fa-pen mr-1" /> แก้ไขวัน
          </button>
          <button
            onClick={removeDay}
            className="text-sm text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg"
          >
            <i className="fas fa-trash" />
          </button>
        </div>
      </div>

      {editingDay ? (
        <form action={saveDay} className="p-4 bg-gray-50 border-b border-gray-100 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="ป้ายวัน">
              <input name="dateLabel" defaultValue={day.dateLabel} className={inputCls} />
            </Field>
            <Field label="ไอคอน FA">
              <input name="icon" defaultValue={day.icon} className={inputCls} />
            </Field>
            <Field label="ธีมสี">
              <select name="colorTheme" defaultValue={day.colorTheme} className={inputCls}>
                {COLOR_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="ลำดับ">
              <input
                name="sortOrder"
                type="number"
                defaultValue={day.sortOrder}
                className={inputCls}
              />
            </Field>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingDay(false)}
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

      <ul className="divide-y divide-gray-100">
        {day.items.map((it) => (
          <li key={it.id} className="px-4 py-3">
            {editingItem === it.id ? (
              <form
                action={(fd) => saveItem(it.id, fd)}
                className="grid grid-cols-1 md:grid-cols-[120px_1fr_80px_auto] gap-2 items-center"
              >
                <input name="time" defaultValue={it.time} className={inputCls} />
                <input
                  name="description"
                  defaultValue={it.description}
                  className={inputCls}
                />
                <input
                  name="sortOrder"
                  type="number"
                  defaultValue={it.sortOrder}
                  className={inputCls}
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-primary text-white text-xs px-3 py-2 rounded-lg"
                  >
                    บันทึก
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="text-xs text-gray-500 px-2"
                  >
                    ปิด
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div className="flex gap-3 min-w-0">
                  <span className="text-sm font-semibold text-gray-800 min-w-[80px]">
                    {it.time}
                  </span>
                  <span className="text-sm text-gray-600 truncate">
                    {it.description}
                  </span>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => setEditingItem(it.id)}
                    className="text-xs text-primary hover:bg-blue-50 px-2 py-1 rounded"
                  >
                    <i className="fas fa-pen" />
                  </button>
                  <button
                    onClick={() => removeItem(it.id)}
                    className="text-xs text-red-600 hover:bg-red-50 px-2 py-1 rounded"
                  >
                    <i className="fas fa-trash" />
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="p-3 border-t border-gray-100 bg-gray-50">
        {addingItem ? (
          <form
            action={addItem}
            className="grid grid-cols-1 md:grid-cols-[120px_1fr_80px_auto] gap-2"
          >
            <input
              name="time"
              placeholder="13:00 น."
              required
              className={inputCls}
            />
            <input
              name="description"
              placeholder="รายละเอียดรายการ"
              required
              className={inputCls}
            />
            <input
              name="sortOrder"
              type="number"
              placeholder="ลำดับ"
              defaultValue={100}
              className={inputCls}
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-primary text-white text-xs px-3 py-2 rounded-lg"
              >
                เพิ่ม
              </button>
              <button
                type="button"
                onClick={() => setAddingItem(false)}
                className="text-xs text-gray-500 px-2"
              >
                ยกเลิก
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setAddingItem(true)}
            className="text-sm text-primary"
          >
            <i className="fas fa-plus mr-1" /> เพิ่มรายการเวลา
          </button>
        )}
      </div>
    </div>
  );
}

function AddDayForm() {
  const [open, setOpen] = useState(false);
  async function submit(fd: FormData) {
    await createDay(fd);
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="bg-primary hover:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg"
      >
        <i className="fas fa-plus mr-2" /> เพิ่มวันใหม่
      </button>
    );
  }

  return (
    <form
      action={submit}
      className="bg-white rounded-xl border border-primary/40 p-5 space-y-4"
    >
      <h3 className="font-semibold text-gray-800">เพิ่มวันใหม่</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="ป้ายวัน" hint="เช่น วันจันทร์ที่ 18 พฤษภาคม 2569">
          <input name="dateLabel" required className={inputCls} />
        </Field>
        <Field label="ไอคอน FA" hint="เช่น calendar-day, comments, map">
          <input name="icon" defaultValue="calendar-day" className={inputCls} />
        </Field>
        <Field label="ธีมสี">
          <select name="colorTheme" defaultValue="primary" className={inputCls}>
            {COLOR_OPTIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="ลำดับ">
          <input name="sortOrder" type="number" defaultValue={100} className={inputCls} />
        </Field>
      </div>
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
  );
}

export default function ScheduleManager({
  days,
}: {
  days: ScheduleDayWithItems[];
}) {
  return (
    <div className="space-y-4">
      <AddDayForm />
      <div className="space-y-4">
        {days.length === 0 ? (
          <p className="text-sm text-gray-500 bg-white p-6 rounded-xl border border-gray-200 text-center">
            ยังไม่มีกำหนดการ
          </p>
        ) : (
          days.map((d) => <DayCard key={d.id} day={d} />)
        )}
      </div>
    </div>
  );
}
