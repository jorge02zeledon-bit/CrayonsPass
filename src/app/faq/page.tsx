import type { Metadata } from "next";
import Link from "next/link";
import { getFeaturedEvent, formatPrice } from "@/config/events";
import { site } from "@/config/site";
import { getDict } from "@/i18n/server";
import { fmt } from "@/i18n/dictionaries";

export const metadata: Metadata = { title: "FAQ" };

export default async function FaqPage() {
  const ev = getFeaturedEvent();
  const { t: dict } = await getDict();
  const t = dict.faq;
  const v = { school: site.school, price: formatPrice(ev.priceCents), arrival: ev.arrivalLabel, performers: ev.performersLabel, time: ev.timeLabel, email: site.contactEmail, venue: ev.venue, address: ev.venueAddress };
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">{t.title}</h1>
      <div className="mt-8 space-y-3">
        {t.items.map((f) => (
          <details key={f.q} className="card group p-5">
            <summary className="cursor-pointer list-none font-display text-lg text-pine-900 marker:content-none">
              <span className="mr-2 inline-block transition group-open:rotate-90">▸</span>{f.q}
            </summary>
            <p className="mt-3 text-ink-soft">{fmt(f.a, v)}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-cream/80">{t.still} <Link href="/contact" className="underline">{t.contact}</Link>.</p>
    </div>
  );
}
