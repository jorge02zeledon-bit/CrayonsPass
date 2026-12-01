import { NextResponse } from "next/server";
import { isStaff } from "@/lib/admin-auth";
import { listOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await isStaff())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const url = new URL(req.url);
  const event = url.searchParams.get("event") || undefined;
  try {
    const orders = await listOrders(event);
    return NextResponse.json({ orders, fetchedAt: Date.now() });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not load orders." }, { status: 502 });
  }
}
