import type { Metadata } from "next";
import { site } from "@/config/site";
import { getFeaturedEvent, localizeEvent } from "@/config/events";
import { getDict } from "@/i18n/server";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const { locale, t: dict } = await getDict();
  const t = dict.contact;
  const ev = localizeEvent(getFeaturedEvent(), locale);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">{t.title}</h1>
      <p className="mt-2 text-cream/85">{t.lead}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${site.contactEmail}`} className="card block p-6 transition hover:-translate-y-0.5">
          <div className="text-3xl" aria-hidden="true">✉️</div>
          <h2 className="mt-2 font-display text-xl text-pine-900">{t.email}</h2>
          <p className="mt-1 break-all text-cranberry-600 underline">{site.contactEmail}</p>
        </a>
        {site.contactPhone ? (
          <a href={`tel:${site.contactPhone}`} className="card block p-6 transition hover:-translate-y-0.5">
            <div className="text-3xl" aria-hidden="true">📞</div>
            <h2 className="mt-2 font-display text-xl text-pine-900">{t.phone}</h2>
            <p className="mt-1 text-cranberry-600 underline">{site.contactPhone}</p>
          </a>
        ) : (
          <div className="card p-6">
            <div className="text-3xl" aria-hidden="true">🏫</div>
            <h2 className="mt-2 font-display text-xl text-pine-900">{t.office}</h2>
            <p className="mt-1 text-ink-soft">{t.officeText}</p>
          </div>
        )}
        <div className="card p-6 sm:col-span-2">
          <div className="text-3xl" aria-hidden="true">📍</div>
          <h2 className="mt-2 font-display text-xl text-pine-900">{t.venue}</h2>
          <p className="mt-1 text-ink">{ev.venue}</p>
          <p className="text-ink-soft">{ev.venueAddress}</p>
        </div>
      </div>
    </div>
  );
}
