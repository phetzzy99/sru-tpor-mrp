"use client";

import type { Location } from "@/lib/schema";
import { useToast } from "./Toast";

export default function LocationSection({ location }: { location: Location }) {
  const { show } = useToast();

  const openMaps = () => {
    if (location.mapsUrl && location.mapsUrl !== "#") {
      window.open(location.mapsUrl, "_blank", "noopener");
      show("กำลังเปิดแผนที่ Google Maps...");
    } else {
      show("ยังไม่มีลิงก์แผนที่", "error");
    }
  };

  return (
    <section id="location" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">
              สถานที่จัดงาน
            </span>
            <h2 className="text-3xl font-bold mb-6">
              {location.title}
              <br />
              {location.subtitle}
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">{location.intro}</p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <i className="fas fa-map-marker-alt text-accent" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-200">ที่อยู่</h5>
                  <p className="text-sm text-gray-400">{location.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <i className="fas fa-phone-alt text-accent" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-200">
                    ติดต่อสอบถาม (ฝ่ายจัดงาน)
                  </h5>
                  <p className="text-sm text-gray-400">{location.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <i className="fas fa-plane-arrival text-accent" />
                </div>
                <div>
                  <h5 className="font-semibold text-gray-200">การเดินทาง</h5>
                  <p className="text-sm text-gray-400">{location.travelInfo}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl h-[400px] bg-gray-800 relative group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={location.mapImageUrl}
              alt={location.title}
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button
                type="button"
                onClick={openMaps}
                className="bg-primary/90 backdrop-blur text-white px-6 py-3 rounded-full flex items-center gap-2 pointer-events-auto hover:bg-primary cursor-pointer transition-colors shadow-lg"
              >
                <i className="fas fa-map-marked-alt" /> เปิดแผนที่ Google Maps
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
