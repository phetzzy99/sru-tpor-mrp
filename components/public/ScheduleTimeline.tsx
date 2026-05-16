"use client";

import type { ScheduleDayWithItems } from "@/lib/data";
import { useToast } from "./Toast";

const NODE_COLORS: Record<string, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  accent: "bg-accent",
};

export default function ScheduleTimeline({
  days,
  note,
}: {
  days: ScheduleDayWithItems[];
  note: string;
}) {
  const { show } = useToast();

  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary mb-4">กำหนดการจัดงาน</h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-gray-600">{note}</p>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:to-transparent">
          {days.map((day) => {
            const nodeColor = NODE_COLORS[day.colorTheme] ?? NODE_COLORS.primary;
            const highlight = day.colorTheme === "secondary" ? "bg-blue-50/50" : "";
            return (
              <div
                key={day.id}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white ${nodeColor} text-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow`}
                >
                  <i className={`fas fa-${day.icon}`} />
                </div>
                <div
                  className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-gray-100 bg-white shadow-sm ${highlight}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-primary text-lg">
                      {day.dateLabel}
                    </h4>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-2 mt-3">
                    {day.items.map((it) => (
                      <li key={it.id} className="flex gap-3">
                        <span className="font-medium text-gray-800 min-w-[80px]">
                          {it.time}
                        </span>
                        {it.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => show("ดาวน์โหลดกำหนดการ — กรุณาเพิ่มลิงก์ใน /admin/downloads", "error")}
            className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg font-medium transition-colors"
          >
            <i className="fas fa-download mr-2" /> ดาวน์โหลดกำหนดการฉบับเต็ม (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
