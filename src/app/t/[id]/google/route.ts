import { NextResponse } from "next/server";
import { getOrder } from "@/lib/orders";
import { ticketUrl } from "@/lib/ticket";
import { googleWalletConfigured, buildGoogleWalletUrl } from "@/lib/wallet/google";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!googleWalletConfigured()) return NextResponse.json({ error: "Google Wallet is not enabled for this event yet." }, { status: 404 });
  const order = await getOrder(id);
  if (!order || !order.paid) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });
  try {
    const url = ticketUrl(order.id);
    return NextResponse.redirect(await buildGoogleWalletUrl(order, url), 302);
  } catch (e) {
    console.error("google wallet error", e);
    return NextResponse.json({ error: "Could not build the wallet pass." }, { status: 500 });
  }
}
