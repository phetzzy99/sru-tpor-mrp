"use client";

import { useActionState } from "react";
import type { Location } from "@/lib/schema";
import { saveLocation } from "@/app/admin/_actions/location";
import { Field, inputCls } from "@/components/admin/Field";
import { SaveButton } from "@/components/admin/SaveButton";
import { StatusMessage } from "@/components/admin/StatusMessage";

type State = { ok?: boolean; message?: string; error?: string } | undefined;

export default function LocationForm({ location }: { location: Location }) {
  const [state, action] = useActionState<State, FormData>(saveLocation, undefined);

  return (
    <form
      action={action}
      className="bg-white rounded-xl border border-gray-200 p-6 space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="ชื่อสถานที่ บรรทัด 1">
          <input name="title" defaultValue={location.title} className={inputCls} />
        </Field>
        <Field label="ชื่อสถานที่ บรรทัด 2">
          <input name="subtitle" defaultValue={location.subtitle} className={inputCls} />
        </Field>
      </div>
      <Field label="คำอธิบายสถานที่">
        <textarea
          name="intro"
          defaultValue={location.intro}
          rows={3}
          className={inputCls}
        />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Field label="ที่อยู่">
          <input name="address" defaultValue={location.address} className={inputCls} />
        </Field>
        <Field label="เบอร์ติดต่อ">
          <input name="phone" defaultValue={location.phone} className={inputCls} />
        </Field>
        <Field label="ข้อมูลการเดินทาง">
          <input
            name="travelInfo"
            defaultValue={location.travelInfo}
            className={inputCls}
          />
        </Field>
        <Field label="ลิงก์ Google Maps">
          <input name="mapsUrl" defaultValue={location.mapsUrl} className={inputCls} />
        </Field>
        <Field label="URL รูปแผนที่/มุมสูง">
          <input
            name="mapImageUrl"
            defaultValue={location.mapImageUrl}
            className={inputCls}
          />
        </Field>
        <Field label="อีเมลฝ่ายเลขาฯ">
          <input
            name="contactEmail"
            type="email"
            defaultValue={location.contactEmail}
            className={inputCls}
          />
        </Field>
        <Field label="เว็บไซต์">
          <input
            name="contactWebsite"
            defaultValue={location.contactWebsite}
            className={inputCls}
          />
        </Field>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
        <StatusMessage state={state} />
        <SaveButton />
      </div>
    </form>
  );
}
