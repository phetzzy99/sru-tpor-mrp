import type {
  Meeting,
  Download,
  ScheduleDay,
  ScheduleItem,
  Location,
} from "./schema";

export const DEFAULT_MEETING: Meeting = {
  id: 1,
  badgeText: "18-19 พฤษภาคม 2569",
  titleLine1: "การประชุมอธิการบดี",
  titleLine2: "มหาวิทยาลัยราชภัฏแห่งประเทศไทย (ทปอ.มรภ.)",
  subtitle: "ครั้งที่ 3(187)/2569",
  venueLine: "ณ วิทยาลัยสหวิทยาการ เกาะสมุย มหาวิทยาลัยราชภัฏสุราษฎร์ธานี",
  heroImageUrl:
    "https://images.unsplash.com/photo-1537956965359-7573183d1f57?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
  aboutImageUrl:
    "https://images.unsplash.com/photo-1544256718-3baf2473214d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  aboutTitle: "ยินดีต้อนรับสู่เกาะสมุย",
  aboutBody:
    "มหาวิทยาลัยราชภัฏสุราษฎร์ธานี มีความยินดีเป็นอย่างยิ่งที่ได้เป็นเจ้าภาพจัดการประชุมอธิการบดีมหาวิทยาลัยราชภัฏแห่งประเทศไทย (ทปอ.มรภ.) ครั้งที่ 3(187)/2569 ณ วิทยาลัยสหวิทยาการ เกาะสมุย\n\nการประชุมครั้งนี้มุ่งเน้นการขับเคลื่อนยุทธศาสตร์มหาวิทยาลัยราชภัฏเพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน พร้อมทั้งเป็นเวทีในการแลกเปลี่ยนเรียนรู้และสร้างความร่วมมือเครือข่ายมหาวิทยาลัยราชภัฏทั้ง 38 แห่ง ท่ามกลางบรรยากาศที่สวยงามและเป็นธรรมชาติของเกาะสมุย",
  participantStat: "อธิการบดี 38 แห่ง",
  durationStat: "2 วัน 1 คืน",
  scheduleNote:
    "วันที่ 18-19 พฤษภาคม 2569 ณ วิทยาลัยสหวิทยาการ เกาะสมุย",
  updatedAt: new Date(),
};

export const DEFAULT_DOWNLOADS: Download[] = [
  {
    id: 1,
    title: "เอกสารการประชุม",
    description:
      "ระเบียบวาระ รายงานการประชุม และเอกสารประกอบการประชุม ทปอ.มรภ. ครั้งที่ 3(187)/2569",
    url: "#",
    icon: "folder-open",
    buttonLabel: "ดาวน์โหลดเอกสารทั้งหมด",
    colorTheme: "blue",
    sortOrder: 1,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 2,
    title: "รูปภาพการประชุม",
    description:
      "ประมวลภาพบรรยากาศการประชุมและกิจกรรมต่างๆ ตลอดทั้งงาน (ลิงก์ Google Drive)",
    url: "#",
    icon: "images",
    buttonLabel: "เข้าชมแกลเลอรี่ภาพ",
    colorTheme: "pink",
    sortOrder: 2,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const DEFAULT_SCHEDULE: Array<ScheduleDay & { items: ScheduleItem[] }> = [
  {
    id: 1,
    dateLabel: "วันจันทร์ที่ 18 พฤษภาคม 2569",
    icon: "calendar-day",
    colorTheme: "primary",
    sortOrder: 1,
    items: [
      {
        id: 1,
        dayId: 1,
        time: "13:00 น.",
        description: "คณะผู้บริหารเดินทางถึงเกาะสมุย และลงทะเบียนเข้าที่พัก",
        sortOrder: 1,
      },
      {
        id: 2,
        dayId: 1,
        time: "16:00 น.",
        description: "การประชุมกลุ่มย่อย (อธิการบดี)",
        sortOrder: 2,
      },
      {
        id: 3,
        dayId: 1,
        time: "18:30 น.",
        description: "งานเลี้ยงต้อนรับ (Welcome Dinner)",
        sortOrder: 3,
      },
    ],
  },
  {
    id: 2,
    dateLabel: "วันอังคารที่ 19 พฤษภาคม 2569 (วันประชุมหลัก)",
    icon: "comments",
    colorTheme: "secondary",
    sortOrder: 2,
    items: [
      { id: 4, dayId: 2, time: "08:30 น.", description: "ลงทะเบียนเข้าร่วมประชุม", sortOrder: 1 },
      { id: 5, dayId: 2, time: "09:00 น.", description: "พิธีเปิดการประชุม ทปอ.มรภ. ครั้งที่ 3(187)/2569", sortOrder: 2 },
      { id: 6, dayId: 2, time: "09:30 น.", description: "ดำเนินการประชุมตามระเบียบวาระ", sortOrder: 3 },
      { id: 7, dayId: 2, time: "12:00 น.", description: "พักรับประทานอาหารกลางวัน", sortOrder: 4 },
      { id: 8, dayId: 2, time: "13:30 น.", description: "ดำเนินการประชุม (ต่อ)", sortOrder: 5 },
      { id: 9, dayId: 2, time: "16:30 น.", description: "ปิดการประชุม", sortOrder: 6 },
    ],
  },
  {
    id: 3,
    dateLabel: "วันพุธที่ 20 พฤษภาคม 2569",
    icon: "map",
    colorTheme: "accent",
    sortOrder: 3,
    items: [
      { id: 10, dayId: 3, time: "08:30 น.", description: "ศึกษาดูงานศิลปวัฒนธรรมและการท่องเที่ยวชุมชนเกาะสมุย", sortOrder: 1 },
      { id: 11, dayId: 3, time: "12:00 น.", description: "รับประทานอาหารกลางวัน", sortOrder: 2 },
      { id: 12, dayId: 3, time: "13:30 น.", description: "เดินทางกลับโดยสวัสดิภาพ", sortOrder: 3 },
    ],
  },
];

export const DEFAULT_LOCATION: Location = {
  id: 1,
  title: "วิทยาลัยสหวิทยาการ เกาะสมุย",
  subtitle: "มหาวิทยาลัยราชภัฏสุราษฎร์ธานี",
  intro:
    "ตั้งอยู่บนเกาะสมุย จังหวัดสุราษฎร์ธานี แวดล้อมด้วยธรรมชาติที่งดงามและสิ่งอำนวยความสะดวกที่ครบครัน เหมาะสำหรับการจัดการประชุมระดับชาติ พร้อมให้การต้อนรับผู้เข้าร่วมประชุมทุกท่านด้วยความอบอุ่น",
  address:
    "เลขที่ 123 หมู่ 1 ตำบลบ่อผุด อำเภอเกาะสมุย จังหวัดสุราษฎร์ธานี 84320",
  phone: "077-913-333 หรือ 081-234-5678",
  travelInfo: "ห่างจากสนามบินสมุยประมาณ 15 นาที มีรถตู้รับ-ส่งตามจุดที่กำหนด",
  mapsUrl: "https://maps.google.com/?q=Koh+Samui",
  mapImageUrl:
    "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  contactEmail: "cupt-rajabhat@example.ac.th",
  contactWebsite: "www.rajabhat.ac.th",
  updatedAt: new Date(),
};
