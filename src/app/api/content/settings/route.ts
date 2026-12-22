import { NextResponse } from "next/server";
import { adminDenied } from "@/lib/content/admin-guard";
import { updateSettings } from "@/lib/content/supabase";

export async function PATCH(request: Request) {
  const denied = await adminDenied();
  if (denied) return denied;
  let body: { autoPublish?: boolean };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (typeof body.autoPublish !== "boolean") return NextResponse.json({ ok: false }, { status: 400 });
  if (!(await updateSettings({ auto_publish: body.autoPublish }))) {
    return NextResponse.json(
      { ok: false, error: "Settings were not saved. Check SUPABASE_SERVICE_ROLE_KEY and run supabase/content.sql." },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true, autoPublish: body.autoPublish });
}
