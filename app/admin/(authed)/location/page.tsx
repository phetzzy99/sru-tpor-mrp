import { getLocation } from "@/lib/data";
import LocationForm from "./LocationForm";

export default async function LocationPage() {
  const loc = await getLocation();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">สถานที่ / ติดต่อ</h2>
        <p className="text-sm text-gray-500 mt-1">
          ข้อมูลในส่วนสถานที่จัดงาน ฟุตเตอร์ และลิงก์ Google Maps
        </p>
      </div>
      <LocationForm location={loc} />
    </div>
  );
}
