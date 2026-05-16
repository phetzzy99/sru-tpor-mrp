"use client";

import type { Download } from "@/lib/schema";
import { useToast } from "./Toast";

const COLORS: Record<
  string,
  { iconBg: string; iconText: string; btnBg: string; btnHover: string }
> = {
  blue: {
    iconBg: "bg-blue-50",
    iconText: "text-primary",
    btnBg: "bg-primary",
    btnHover: "hover:bg-blue-800",
  },
  pink: {
    iconBg: "bg-pink-50",
    iconText: "text-pink-500",
    btnBg: "bg-pink-500",
    btnHover: "hover:bg-pink-600",
  },
  green: {
    iconBg: "bg-green-50",
    iconText: "text-green-600",
    btnBg: "bg-green-600",
    btnHover: "hover:bg-green-700",
  },
  amber: {
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    btnBg: "bg-amber-500",
    btnHover: "hover:bg-amber-600",
  },
};

function getColor(theme: string) {
  return COLORS[theme] ?? COLORS.blue;
}

export default function DocumentsGrid({ items }: { items: Download[] }) {
  const { show } = useToast();

  const handleClick = (item: Download, e: React.MouseEvent) => {
    if (!item.url || item.url === "#") {
      e.preventDefault();
      show("ยังไม่มีลิงก์ดาวน์โหลดสำหรับรายการนี้", "error");
      return;
    }
    show(`เริ่มเปิด: ${item.title}`);
  };

  return (
    <section id="documents" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary mb-4">
            เอกสารการประชุม และรูปภาพการประชุม
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            ท่านสามารถดาวน์โหลดเอกสารประกอบการประชุม และเข้าชมประมวลภาพบรรยากาศการประชุมได้ที่นี่
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {items.map((item) => {
            const c = getColor(item.colorTheme);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover flex flex-col h-full items-center text-center"
              >
                <div
                  className={`w-20 h-20 rounded-full ${c.iconBg} ${c.iconText} flex items-center justify-center text-3xl mb-6`}
                >
                  <i className={`fas fa-${item.icon}`} />
                </div>
                <div className="mb-6 flex-grow">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-500">{item.description}</p>
                </div>
                <div className="w-full mt-auto pt-6 border-t border-gray-100">
                  <a
                    href={item.url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleClick(item, e)}
                    className={`w-full ${c.btnBg} ${c.btnHover} text-white font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2`}
                  >
                    <i className="fas fa-external-link-alt" /> {item.buttonLabel}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
