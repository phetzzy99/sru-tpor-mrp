import Navbar from "@/components/public/Navbar";
import Hero from "@/components/public/Hero";
import About from "@/components/public/About";
import DocumentsGrid from "@/components/public/DocumentsGrid";
import ScheduleTimeline from "@/components/public/ScheduleTimeline";
import LocationSection from "@/components/public/LocationSection";
import Footer from "@/components/public/Footer";
import { ToastProvider } from "@/components/public/Toast";
import {
  getDownloads,
  getLocation,
  getMeeting,
  getSchedule,
} from "@/lib/data";

export const revalidate = 60;

export default async function HomePage() {
  const [meeting, downloads, schedule, location] = await Promise.all([
    getMeeting(),
    getDownloads(),
    getSchedule(),
    getLocation(),
  ]);

  return (
    <ToastProvider>
      <Navbar subtitle={meeting.subtitle} />
      <Hero meeting={meeting} />
      <About meeting={meeting} />
      <DocumentsGrid items={downloads} />
      <ScheduleTimeline days={schedule} note={meeting.scheduleNote} />
      <LocationSection location={location} />
      <Footer meeting={meeting} location={location} />
    </ToastProvider>
  );
}
