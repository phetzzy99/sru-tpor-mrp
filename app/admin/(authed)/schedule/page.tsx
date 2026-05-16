import { getSchedule } from "@/lib/data";
import ScheduleManager from "./ScheduleManager";

export default async function SchedulePage() {
  const days = await getSchedule();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">กำหนดการ</h2>
        <p className="text-sm text-gray-500 mt-1">
          จัดการวันและรายการเวลาในส่วน Timeline ของหน้าแรก
        </p>
      </div>
      <ScheduleManager days={days} />
    </div>
  );
}
