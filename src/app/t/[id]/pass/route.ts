import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";
import { ticketUrl } from "@/lib/ticket";
import { appleWalletConfigured, buildApplePass } from "@/lib/wallet/apple";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!appleWalletConfigured()) return NextResponse.json({ error: "Apple Wallet is not enabled for this event yet." }, { status: 404 });
  const order = await getOrder(id);
  if (!order || !order.paid) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  try {
    const buf = await buildApplePass(order, ticketUrl(order.id));
    return new NextResponse(new Uint8Array(buf), {
      headers: {
        "content-type": "application/vnd.apple.pkpass",
        "content-disposition": `attachment; filename="crayonspass-${id.slice(-8)}.pkpass"`,
        "cache-control": "no-store",
      },
    });
  } catch (e) {
    console.error("pkpass error", e);
    return NextResponse.json({ error: "Could not build the wallet pass." }, { status: 500 });
  }
}
