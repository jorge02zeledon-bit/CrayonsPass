import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { getOrder } from "@/lib/orders";
import { ticketUrl } from "@/lib/ticket";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrder(id);
  if (!order || !order.paid) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  const png = await QRCode.toBuffer(ticketUrl(order.id), { errorCorrectionLevel: "M", margin: 2, width: 800, color: { dark: "#0b3324", light: "#ffffff" } });
  return new NextResponse(new Uint8Array(png), { headers: { "content-type": "image/png", "cache-control": "private, max-age=3600" } });
}
