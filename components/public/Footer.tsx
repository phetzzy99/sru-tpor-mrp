import type { Location, Meeting } from "@/lib/schema";

export default function Footer({
  meeting,
  location,
}: {
  meeting: Meeting;
  location: Location;
}) {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                <i className="fas fa-university text-sm" />
              </div>
              <span className="text-xl font-bold text-white">ทปอ.มรภ.</span>
            </div>
            <p className="text-sm mb-4">
              การประชุมอธิการบดี มหาวิทยาลัยราชภัฏแห่งประเทศไทย {meeting.subtitle}
              <br />
              เจ้าภาพ: มหาวิทยาลัยราชภัฏสุราษฎร์ธานี
            </p>
          </div>
          <div className="col-span-1">
            <h4 className="text-white font-semibold mb-4">ลิงก์ด่วน</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-accent transition-colors">
                  หน้าแรก
                </a>
              </li>
              <li>
                <a
                  href="#documents"
                  className="hover:text-accent transition-colors"
                >
                  เอกสารและรูปภาพ
                </a>
              </li>
              <li>
                <a
                  href="#schedule"
                  className="hover:text-accent transition-colors"
                >
                  กำหนดการ
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="hover:text-accent transition-colors"
                >
                  สถานที่/ที่พัก
                </a>
              </li>
            </ul>
          </div>
          <div className="col-span-1">
            <h4 className="text-white font-semibold mb-4">ฝ่ายเลขาฯ ทปอ.มรภ.</h4>
            <p className="text-sm mb-2">
              <i className="fas fa-envelope mr-2" /> {location.contactEmail}
            </p>
            <p className="text-sm">
              <i className="fas fa-globe mr-2" /> {location.contactWebsite}
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>
            &copy; 2569 มหาวิทยาลัยราชภัฏสุราษฎร์ธานี (Suratthani Rajabhat University).
            สงวนลิขสิทธิ์.
          </p>
        </div>
      </div>
    </footer>
  );
}
