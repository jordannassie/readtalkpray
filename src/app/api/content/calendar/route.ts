import { NextResponse } from "next/server";
import { adminDenied } from "@/lib/content/admin-guard";
import { listCalendar, updateCalendarStatus } from "@/lib/content/supabase";
import { CALENDAR_STATUSES, type CalendarStatus } from "@/lib/content/types";
import { isUuid } from "@/lib/groups/text";

function isStatus(value: unknown): value is CalendarStatus {
  return CALENDAR_STATUSES.includes(value as CalendarStatus);
}

export async function GET(request: Request) {
  const denied = await adminDenied();
  if (denied) return denied;
  const params = new URL(request.url).searchParams;
  const status = params.get("status");
  if (status && !isStatus(status)) return NextResponse.json({ ok: false, error: "Unknown status." }, { status: 400 });
  const { items, error } = await listCalendar({
    status: status ? (status as CalendarStatus) : undefined,
    locale: params.get("locale") ?? undefined,
  });
  if (error) return NextResponse.json({ ok: false, error }, { status: 503 });
  return NextResponse.json({ ok: true, items });
}

export async function PATCH(request: Request) {
  const denied = await adminDenied();
  if (denied) return denied;
  let body: { id?: string; status?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!body.id || !isUuid(body.id) || !isStatus(body.status)) {
    return NextResponse.json({ ok: false, error: "Send an id and a valid status." }, { status: 400 });
  }
  const item = await updateCalendarStatus(body.id, body.status);
  if (!item) return NextResponse.json({ ok: false, error: "That calendar item was not updated." }, { status: 404 });
  return NextResponse.json({ ok: true, item });
}
