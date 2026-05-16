import Link from "next/link";
import { logoutAction } from "../login/actions";

const NAV = [
  { href: "/admin", label: "แดชบอร์ด", icon: "gauge" },
  { href: "/admin/meeting", label: "ข้อมูลหัวเรื่อง", icon: "heading" },
  { href: "/admin/downloads", label: "ลิงก์ดาวน์โหลด", icon: "folder-open" },
  { href: "/admin/schedule", label: "กำหนดการ", icon: "calendar-days" },
  { href: "/admin/location", label: "สถานที่/ติดต่อ", icon: "map-marker-alt" },
];

export default function AuthedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center">
              <i className="fas fa-university" />
            </div>
            <div>
              <h1 className="font-bold text-gray-800 text-sm sm:text-base">
                ระบบจัดการเว็บไซต์ ทปอ.มรภ.
              </h1>
              <p className="text-xs text-gray-500">ครั้งที่ 3(187)/2569</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="text-sm px-3 py-1.5 rounded-lg text-primary hover:bg-blue-50"
            >
              <i className="fas fa-external-link-alt mr-1" /> ดูเว็บ
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="text-sm px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50"
              >
                <i className="fas fa-sign-out-alt mr-1" /> ออกจากระบบ
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col md:flex-row gap-6 px-4 py-6">
        <aside className="md:w-56 shrink-0">
          <nav className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary border-b border-gray-100 last:border-b-0"
                  >
                    <i className={`fas fa-${n.icon} w-4 text-gray-400`} />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
