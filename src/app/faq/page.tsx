import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedEvent, formatPrice } from "@/config/events";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  const ev = getFeaturedEvent();
  const faqs = [
    { q: "Do Crayons students need a ticket?", a: `Students of ${site.school} attend free. Add each student to your order by name and tick "Crayons student" so they are not charged. This lets us seat and check in your family together.` },
    { q: "Who pays the ticket fee?", a: `Parents, grandparents, siblings who are not Crayons students, friends and any other guests pay ${formatPrice(ev.priceCents)} each.` },
    { q: "What time should we arrive?", a: `Performing students must arrive by ${ev.arrivalLabel}. Doors open for guests at 6:00 PM and the show starts at ${ev.timeLabel}. Please be seated by 6:50 PM.` },
    { q: "How do I get my ticket?", a: "Right after payment you land on your ticket page with a QR code, and the link is in your confirmation. Save it to your phone or add it to Apple Wallet. One QR code covers everyone on your order." },
    { q: "Can I add my ticket to Apple Wallet or Google Wallet?", a: "Yes. Your ticket page has an \"Add to Apple Wallet\" button on iPhone and a Google Wallet button on Android when those are enabled for the event. If you don't see them, you can save the ticket image or screenshot the QR code." },
    { q: "I lost my ticket link. What now?", a: "Use Find my ticket and enter the email you used at checkout. Your tickets will be listed there." },
    { q: "Can I buy tickets for more than one family?", a: "Yes. Add everyone attending to one order, or place separate orders. Each order has its own QR code." },
    { q: "What if I can no longer attend?", a: `Please email ${site.contactEmail} and we'll do our best to help.` },
    { q: "Is my payment secure?", a: "Payments are processed by Stripe, the same provider used by millions of businesses. CrayonsPass never sees or stores your card details." },
    { q: "Will there be reserved seating?", a: "Seating is general admission. Arrive early for the best seats." },
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">Frequently asked questions</h1>
      <div className="mt-8 space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="card group p-5">
            <summary className="cursor-pointer list-none font-display text-lg text-pine-900 marker:content-none">
              <span className="mr-2 inline-block transition group-open:rotate-90">▸</span>{f.q}
            </summary>
            <p className="mt-3 text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-cream/80">Still have a question? <Link href="/contact" className="underline">Contact us</Link>.</p>
    </div>
  );
}
