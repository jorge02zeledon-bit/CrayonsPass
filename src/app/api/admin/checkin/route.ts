import { NextResponse } from "next/server";
import { isStaff } from "@/lib/admin-auth";
import { setAllCheckins, setCheckin } from "@/lib/orders";
import { isTicketId } from "@/lib/orders";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!(await isStaff())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { id?: string; index?: number | "all"; present?: boolean } | null;
  if (!body || typeof body.id !== "string" || !isTicketId(body.id) || typeof body.present !== "boolean") {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  try {
    const order = body.index === "all" ? await setAllCheckins(body.id, body.present) : await setCheckin(body.id, Number(body.index), body.present);
    return NextResponse.json({ order });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not update check-in." }, { status: 502 });
  }
}
