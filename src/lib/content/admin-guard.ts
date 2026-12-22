import { NextResponse } from "next/server";
import { getSessionAdmin } from "@/lib/auth/admin";

/** Returns the error response for anyone who is not a signed-in admin, otherwise null. */
export async function adminDenied() {
  const session = await getSessionAdmin();
  if (!session.user) return NextResponse.json({ ok: false }, { status: 401 });
  if (!session.admin) return NextResponse.json({ ok: false }, { status: 403 });
  return null;
}
