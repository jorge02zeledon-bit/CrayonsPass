import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { sessionToOrder, markEmailed } from "@/lib/orders";
import { sendTicketEmail, emailConfigured } from "@/lib/email";
import { ticketUrl } from "@/lib/ticket";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe webhook: emails the ticket as soon as a Checkout Session is paid,
 * even if the buyer never lands on the confirmation page.
 * Requires STRIPE_WEBHOOK_SECRET; events are ignored (200) when it is not set.
 */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ received: true, ignored: "webhook secret not configured" });

  const sig = req.headers.get("stripe-signature") ?? "";
  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(raw, sig, secret);
  } catch (e) {
    return NextResponse.json({ error: `Invalid signature: ${(e as Error).message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.metadata?.event && !session.metadata.emailed && emailConfigured()) {
      const order = sessionToOrder(session);
      if (order.paid) {
        try {
          if (await sendTicketEmail(order, ticketUrl(order.id))) await markEmailed(order.id);
        } catch (e) {
          console.error("webhook email failed", e);
        }
      }
    }
  }
  return NextResponse.json({ received: true });
}
