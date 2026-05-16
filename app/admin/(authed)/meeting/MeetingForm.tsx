"use client";

import { useActionState } from "react";
import type { Meeting } from "@/lib/schema";
import { saveMeeting } from "@/app/admin/_actions/meeting";
import { Field, inputCls } from "@/components/admin/Field";
import { SaveButton } from "@/components/admin/SaveButton";
import { StatusMessage } from "@/components/admin/StatusMessage";

type State = { ok?: boolean; message?: string; error?: string } | undefined;

export default function MeetingForm({ meeting }: { meeting: Meeting }) {
  const [state, action] = useActionState<State, FormData>(saveMeeting, undefined);

  return (
    <form action={action} className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="ป้ายวันที่ (badge)" hint="เช่น 18-19 พฤษภาคม 2569">
          <input name="badgeText" defaultValue={meeting.badgeText} className={inputCls} />
        </Field>
        <Field label="คำบรรยายใต้หัวเรื่อง" hint="เช่น ครั้งที่ 3(187)/2569">
          <input name="subtitle" defaultValue={meeting.subtitle} className={inputCls} />
        </Field>
        <Field label="ชื่อเรื่อง บรรทัดที่ 1">
          <input name="titleLine1" defaultValue={meeting.titleLine1} className={inputCls} />
        </Field>
        <Field label="ชื่อเรื่อง บรรทัดที่ 2 (สีเหลือง)">
          <input name="titleLine2" defaultValue={meeting.titleLine2} className={inputCls} />
        </Field>
      </div>

      <Field label="บรรทัดสถานที่ใต้หัวเรื่อง">
        <input name="venueLine" defaultValue={meeting.venueLine} className={inputCls} />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="URL รูป Hero (พื้นหลังด้านบน)">
          <input name="heroImageUrl" defaultValue={meeting.heroImageUrl} className={inputCls} />
        </Field>
        <Field label="URL รูปประกอบ ส่วน 'ยินดีต้อนรับ'">
          <input name="aboutImageUrl" defaultValue={meeting.aboutImageUrl} className={inputCls} />
        </Field>
      </div>

      <Field label="หัวข้อ 'ยินดีต้อนรับ'">
        <input name="aboutTitle" defaultValue={meeting.aboutTitle} className={inputCls} />
      </Field>
      <Field label="คำบรรยาย (เว้นย่อหน้าด้วยบรรทัดว่าง)">
        <textarea
          name="aboutBody"
          defaultValue={meeting.aboutBody}
          rows={6}
          className={inputCls}
        />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="สถิติ 'ผู้เข้าร่วม'" hint="เช่น อธิการบดี 38 แห่ง">
          <input name="participantStat" defaultValue={meeting.participantStat} className={inputCls} />
        </Field>
        <Field label="สถิติ 'ระยะเวลา'" hint="เช่น 2 วัน 1 คืน">
          <input name="durationStat" defaultValue={meeting.durationStat} className={inputCls} />
        </Field>
      </div>

      <Field label="โน้ตใต้หัวข้อกำหนดการ" hint="วันที่ 18-19 พ.ค. 2569 ณ ...">
        <input name="scheduleNote" defaultValue={meeting.scheduleNote} className={inputCls} />
      </Field>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <StatusMessage state={state} />
        <SaveButton />
      </div>
    </form>
  );
}
