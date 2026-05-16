import type { Meeting } from "@/lib/schema";

export default function Hero({ meeting }: { meeting: Meeting }) {
  return (
    <header
      id="home"
      className="hero-bg relative pt-32 pb-20 lg:pt-48 lg:pb-32 flex items-center min-h-[80vh]"
      style={
        { ["--hero-image" as string]: `url('${meeting.heroImageUrl}')` } as React.CSSProperties
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block mb-4 px-4 py-1 rounded-full bg-accent text-primary font-semibold text-sm tracking-wider uppercase">
          {meeting.badgeText}
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 drop-shadow-lg">
          {meeting.titleLine1}
          <br />
          <span className="text-accent">{meeting.titleLine2}</span>
        </h1>
        <p className="mt-4 text-xl sm:text-2xl text-gray-200 max-w-3xl mx-auto font-light drop-shadow">
          {meeting.subtitle}
        </p>
        <p className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto font-light mb-10">
          {meeting.venueLine}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#documents"
            className="px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-blue-800 transition-colors shadow-lg flex items-center justify-center"
          >
            <i className="fas fa-folder-open mr-2" /> เอกสารและรูปภาพ
          </a>
          <a
            href="#location"
            className="px-8 py-3 rounded-full bg-white/20 text-white font-medium hover:bg-white/30 backdrop-blur-md transition-colors shadow-lg flex items-center justify-center border border-white/30"
          >
            <i className="fas fa-map-marker-alt mr-2" /> ข้อมูลสถานที่จัดงาน
          </a>
        </div>
      </div>
    </header>
  );
}
