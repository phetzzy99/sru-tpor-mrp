import { getAllDownloads } from "@/lib/data";
import DownloadsManager from "./DownloadsManager";

export default async function DownloadsPage() {
  const items = await getAllDownloads();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">ลิงก์ดาวน์โหลด</h2>
        <p className="text-sm text-gray-500 mt-1">
          การ์ดแสดงผลในส่วน "เอกสารการประชุม และรูปภาพการประชุม" ของหน้าแรก
        </p>
      </div>
      <DownloadsManager items={items} />
    </div>
  );
}
