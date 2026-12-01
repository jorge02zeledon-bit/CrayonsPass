import { NextResponse } from "next/server";
import { isStaff } from "@/lib/admin-auth";
import { getOrder } from "@/lib/orders";
import { parseTicketId } from "@/lib/ticket";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isStaff())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const tid = parseTicketId(decodeURIComponent(id));
  if (!tid) return NextResponse.json({ error: "That code is not a CrayonsPass ticket." }, { status: 400 });
  const order = await getOrder(tid);
  if (!order) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  return NextResponse.json({ order });
}
