# เว็บไซต์ ทปอ.มรภ. ครั้งที่ 3(187)/2569

Next.js 15 + Neon Postgres + Drizzle ORM
ระบบหลังบ้าน (admin) สำหรับจัดการลิงก์ Google Drive และเนื้อหาทุกส่วนของหน้าเว็บ
รองรับการ deploy บน **Vercel Free (Hobby) plan**

## โครงสร้างหลัก

```
app/
  page.tsx                 # หน้าสาธารณะ ดึงข้อมูลจาก DB
  layout.tsx               # Root layout + Prompt font
  admin/
    login/                 # หน้า login (ไม่มี chrome)
    (authed)/              # route group — มี sidebar + header
      page.tsx             # dashboard
      meeting/             # แก้ Hero/About
      downloads/           # CRUD ลิงก์ Google Drive
      schedule/            # CRUD timeline
      location/            # แก้สถานที่/ติดต่อ
    _actions/              # server actions
lib/
  schema.ts                # Drizzle schema (5 ตาราง)
  db.ts                    # Neon client
  data.ts                  # server fetchers (มี fallback ถ้า DB ว่าง)
  defaults.ts              # ค่าเริ่มต้นจาก index.html
  auth.ts                  # JWT helpers
middleware.ts              # block /admin/* ถ้าไม่ได้ login
scripts/seed.ts            # seed ข้อมูลตั้งต้น
index.html                 # ไฟล์ดีไซน์ต้นฉบับ (เก็บไว้อ้างอิง ไม่ถูก serve)
```

## เริ่มใช้งานบนเครื่อง dev

### 1. ติดตั้ง dependencies
```bash
npm install
```

### 2. สร้าง Neon database
- ไปที่ <https://console.neon.tech> → New Project
- คัดลอก connection string (เลือก "Pooled connection" ถ้ามี)

### 3. ตั้งค่า `.env.local`
```bash
cp .env.example .env.local
```

จากนั้นแก้:
```env
DATABASE_URL="postgresql://...neon.tech/...?sslmode=require"
ADMIN_PASSWORD="รหัสผ่านที่คุณตั้งเอง"
SESSION_SECRET="ผลลัพธ์จาก openssl rand -base64 32"
```

สร้าง `SESSION_SECRET`:
```bash
openssl rand -base64 32
# หรือบน Windows PowerShell:
# [Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

### 4. สร้างตารางและ seed ข้อมูล
```bash
npm run db:push     # สร้างตารางใน Neon ตาม schema
npm run db:seed     # ใส่ข้อมูลตั้งต้นจาก index.html
```

### 5. รัน dev server
```bash
npm run dev
```

- หน้าแรก: <http://localhost:3000>
- Admin: <http://localhost:3000/admin> (จะ redirect ไป `/admin/login`)

## Deploy บน Vercel (Free plan)

### 1. Push code ขึ้น GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

### 2. นำเข้าโปรเจ็กต์ใน Vercel
- ไปที่ <https://vercel.com/new> → import repo
- กด **Deploy** (build จะ pass แม้ DB ว่าง เพราะมี fallback)

### 3. ตั้งค่า Database
- ในหน้า project → **Storage** → **Create Database** → เลือก **Neon**
- Vercel จะ inject `DATABASE_URL` ให้อัตโนมัติ (ใน production และ preview)

### 4. ตั้งค่า ENV vars เพิ่ม
- Settings → Environment Variables
- เพิ่ม `ADMIN_PASSWORD` และ `SESSION_SECRET`
- Redeploy หนึ่งครั้ง

### 5. Push schema และ seed ครั้งแรก
จากเครื่อง local — เขียน `.env.local` ให้ชี้ไปที่ Neon production URL ชั่วคราว
```bash
npm run db:push
npm run db:seed
```
แล้วกลับไปเข้า `https://<project>.vercel.app/admin/login`

## ข้อจำกัด Vercel Free Plan

| Resource | Limit | สถานะ |
| --- | --- | --- |
| Bandwidth | 100 GB/เดือน | เพียงพอ |
| Serverless duration | 10 วินาที | ไม่ใกล้เคียง |
| Build minutes | 6000 นาที | ใช้น้อยมาก |
| Neon storage | 0.5 GB | ใช้ <10MB |
| Neon compute | 191 ชม./เดือน | autoscale to zero |

## การเพิ่ม/ลบลิงก์ Google Drive

1. เข้า `/admin/downloads`
2. คลิก "เพิ่มลิงก์ใหม่"
3. วาง URL (ต้องเป็นไฟล์/โฟลเดอร์ที่ตั้งสิทธิ์ **Anyone with the link**)
4. เลือกธีมสี ไอคอน FontAwesome และข้อความปุ่ม
5. กดบันทึก — หน้าแรกอัปเดตภายใน 60 วินาที (หรือคลิก refresh)

## Tech Choices

- **Next.js 15 App Router** + Server Actions (ไม่มี REST API routes)
- **Drizzle ORM** + Neon HTTP driver — edge-compatible, cold start เร็ว
- **Auth**: single admin password (`ADMIN_PASSWORD`) + JWT cookie (`jose`, HS256, 7-day TTL)
- **ISR**: `revalidate = 60` + `revalidatePath('/')` ทุกครั้งที่ mutate
- **Fallback**: ถ้า DB ว่างหรือ down → ใช้ `lib/defaults.ts` (ค่าเดียวกับ `index.html`)
