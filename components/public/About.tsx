import type { Meeting } from "@/lib/schema";

export default function About({ meeting }: { meeting: Meeting }) {
  const paragraphs = meeting.aboutBody.split(/\n\s*\n/);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={meeting.aboutImageUrl}
              alt={meeting.aboutTitle}
              className="rounded-2xl shadow-xl w-full h-auto object-cover aspect-video"
            />
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold text-primary mb-6">
              {meeting.aboutTitle}
            </h2>
            <div className="w-16 h-1 bg-accent mb-6" />
            {paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-gray-600 mb-6 last:mb-8 leading-relaxed"
              >
                {p}
              </p>
            ))}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary text-xl">
                  <i className="fas fa-users" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">ผู้เข้าร่วม</h4>
                  <p className="text-sm text-gray-500">{meeting.participantStat}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary text-xl">
                  <i className="fas fa-calendar-alt" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">ระยะเวลา</h4>
                  <p className="text-sm text-gray-500">{meeting.durationStat}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
