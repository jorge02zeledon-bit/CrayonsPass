import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";
import { ticketUrl } from "@/lib/ticket";
import { buildIcs } from "@/lib/calendar";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrder(id);
  if (!order || !order.paid || !order.event) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  const body = buildIcs(order.event, ticketUrl(order.id), order.id);
  return new NextResponse(body, {
    headers: { "content-type": "text/calendar; charset=utf-8", "content-disposition": `attachment; filename="${order.event.slug}.ics"` },
  });
}
