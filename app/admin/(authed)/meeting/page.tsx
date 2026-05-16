import { getMeeting } from "@/lib/data";
import MeetingForm from "./MeetingForm";

export default async function MeetingPage() {
  const meeting = await getMeeting();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">ข้อมูลหัวเรื่องการประชุม</h2>
        <p className="text-sm text-gray-500 mt-1">
          ข้อมูลที่แสดงบนส่วน Hero และส่วน "ยินดีต้อนรับ" ของหน้าแรก
        </p>
      </div>
      <MeetingForm meeting={meeting} />
    </div>
  );
}
