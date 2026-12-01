import { NextResponse } from "next/server";
import { getStripe, stripeConfigured } from "@/lib/stripe";
import { encodeAttendees, type Attendee } from "@/lib/orders";
import { getEvent } from "@/config/events";
import { site } from "@/config/site";

export const runtime = "nodejs";

type Body = {
  eventSlug: string;
  purchaserName: string;
  email: string;
  phone: string;
  notes?: string;
  attendees: Attendee[];
};

function clean(s: unknown, max: number): string {
  return typeof s === "string" ? s.trim().replace(/\s+/g, " ").slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const event = getEvent(clean(body.eventSlug, 60));
  if (!event) return NextResponse.json({ error: "Unknown event." }, { status: 400 });

  const purchaserName = clean(body.purchaserName, 80);
  const email = clean(body.email, 120).toLowerCase();
  const phone = clean(body.phone, 30);
  const notes = clean(body.notes, 480);
  const attendees: Attendee[] = Array.isArray(body.attendees)
    ? body.attendees
        .map((a) => ({
          name: clean(a?.name, 80),
          student: Boolean(a?.student),
          grade: a?.student ? clean(a?.grade, 20) : undefined,
          room: a?.student ? clean(a?.room, 40) : undefined,
        }))
        .filter((a) => a.name.length > 0)
        .slice(0, 30)
    : [];

  if (!purchaserName) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!phone) return NextResponse.json({ error: "Please enter a phone number." }, { status: 400 });
  if (attendees.length === 0) return NextResponse.json({ error: "Please add at least one attendee." }, { status: 400 });
  const missingGrade = attendees.find((a) => a.student && !a.grade);
  if (missingGrade) return NextResponse.json({ error: `Please choose a grade for ${missingGrade.name}.` }, { status: 400 });

  const paidCount = attendees.filter((a) => !a.student).length;
  if (paidCount === 0) {
    return NextResponse.json(
      { error: "Every order needs at least one paying guest (parent, family member or friend). Students are added free alongside their guests." },
      { status: 400 },
    );
  }

  if (!stripeConfigured()) {
    return NextResponse.json({ error: "Ticket sales are not open yet. Please check back soon." }, { status: 503 });
  }

  const metadata: Record<string, string> = {
    event: event.slug,
    purchaser_name: purchaserName,
    email,
    phone,
    notes,
    paid_count: String(paidCount),
    ...encodeAttendees(attendees),
  };

  const origin = site.url.replace(/\/$/, "");
  const stripe = getStripe();

  try {
    const session = await stripe.checkout.sessions.create({
      // Checkout Studio configuration (hosted Checkout)
      ui_mode: "hosted_page",
      billing_address_collection: "auto",
      phone_number_collection: { enabled: false },
      automatic_tax: { enabled: false },
      allow_promotion_codes: false,
      submit_type: "auto",
      integration_identifier: "hosted_web_0002",
      origin_context: "web",
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          quantity: paidCount,
          price_data: {
            currency: event.currency,
            unit_amount: event.priceCents,
            product_data: {
              name: "Guest Ticket",
              description: `${event.name} · ${event.dateLabel} at ${event.timeLabel}`,
            },
          },
        },
      ],
      metadata,
      payment_intent_data: {
        description: `${event.shortName} tickets for ${purchaserName}`,
        statement_descriptor_suffix: event.statementDescriptor.slice(0, 22),
        metadata: { event: event.slug, purchaser_name: purchaserName, email, paid_count: String(paidCount) },
      },
      success_url: `${origin}/t/{CHECKOUT_SESSION_ID}?welcome=1`,
      cancel_url: `${origin}/tickets/${event.slug}?canceled=1`,
      custom_text: {
        submit: { message: `${paidCount} guest ticket${paidCount === 1 ? "" : "s"} for ${event.shortName}.` },
      },
      expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("checkout error", e);
    return NextResponse.json({ error: "We couldn't start checkout. Please try again in a moment." }, { status: 502 });
  }
}
