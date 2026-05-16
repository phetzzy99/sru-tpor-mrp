import Link from "next/link";
import { getDownloads, getSchedule } from "@/lib/data";

const CARDS = [
  {
    href: "/admin/meeting",
    title: "ข้อมูลหัวเรื่อง",
    description: "แก้ไขชื่อการประชุม, วันที่, ภาพ Hero, คำอธิบาย และสถิติ",
    icon: "heading",
    color: "bg-blue-50 text-primary",
  },
  {
    href: "/admin/downloads",
    title: "ลิงก์ดาวน์โหลด",
    description: "เพิ่ม/แก้ไข/ลบ ลิงก์ Google Drive ที่แสดงในส่วนเอกสารและรูปภาพ",
    icon: "folder-open",
    color: "bg-pink-50 text-pink-500",
  },
  {
    href: "/admin/schedule",
    title: "กำหนดการ",
    description: "จัดการตารางเวลาของแต่ละวัน เพิ่ม/แก้ไขรายการเวลา",
    icon: "calendar-days",
    color: "bg-amber-50 text-amber-600",
  },
  {
    href: "/admin/location",
    title: "สถานที่/ติดต่อ",
    description: "ที่อยู่, เบอร์โทร, ลิงก์ Google Maps, อีเมลผู้ติดต่อ",
    icon: "map-marker-alt",
    color: "bg-green-50 text-green-600",
  },
];

export default async function DashboardPage() {
  const [downloads, schedule] = await Promise.all([
    getDownloads(),
    getSchedule(),
  ]);
  const scheduleItemCount = schedule.reduce((sum, d) => sum + d.items.length, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">แดชบอร์ด</h2>
        <p className="text-sm text-gray-500 mt-1">
          ภาพรวมเนื้อหาเว็บไซต์ — เปลี่ยนแปลงจะเผยแพร่ภายใน 60 วินาที
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">ลิงก์ดาวน์โหลด</p>
          <p className="text-2xl font-bold text-gray-800">{downloads.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">วันในกำหนดการ</p>
          <p className="text-2xl font-bold text-gray-800">{schedule.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">รายการเวลา</p>
          <p className="text-2xl font-bold text-gray-800">{scheduleItemCount}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500">สถานะ</p>
          <p className="text-sm font-semibold text-green-600 mt-1">
            <i className="fas fa-circle text-[8px] mr-1" /> เผยแพร่อยู่
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CARDS.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="bg-white rounded-xl border border-gray-200 p-5 hover:border-primary hover:shadow-md transition-all flex items-start gap-4"
          >
            <div
              className={`w-12 h-12 rounded-lg ${c.color} flex items-center justify-center text-xl shrink-0`}
            >
              <i className={`fas fa-${c.icon}`} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">{c.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{c.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
