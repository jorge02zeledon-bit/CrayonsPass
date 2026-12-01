import type { Metadata } from "next";
import { site } from "@/config/site";
import { getFeaturedEvent } from "@/config/events";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const ev = getFeaturedEvent();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">Contact us</h1>
      <p className="mt-2 text-cream/85">We&apos;re happy to help with tickets, arrival times or anything about the show.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${site.contactEmail}`} className="card block p-6 transition hover:-translate-y-0.5">
          <div className="text-3xl" aria-hidden="true">✉️</div>
          <h2 className="mt-2 font-display text-xl text-pine-900">Email</h2>
          <p className="mt-1 break-all text-cranberry-600 underline">{site.contactEmail}</p>
        </a>
        {site.contactPhone ? (
          <a href={`tel:${site.contactPhone}`} className="card block p-6 transition hover:-translate-y-0.5">
            <div className="text-3xl" aria-hidden="true">📞</div>
            <h2 className="mt-2 font-display text-xl text-pine-900">Phone</h2>
            <p className="mt-1 text-cranberry-600 underline">{site.contactPhone}</p>
          </a>
        ) : (
          <div className="card p-6">
            <div className="text-3xl" aria-hidden="true">🏫</div>
            <h2 className="mt-2 font-display text-xl text-pine-900">School office</h2>
            <p className="mt-1 text-ink-soft">Ask at the front office during school hours.</p>
          </div>
        )}
        <div className="card p-6 sm:col-span-2">
          <div className="text-3xl" aria-hidden="true">📍</div>
          <h2 className="mt-2 font-display text-xl text-pine-900">Venue</h2>
          <p className="mt-1 text-ink">{ev.venue}</p>
          <p className="text-ink-soft">{ev.venueAddress}</p>
        </div>
      </div>
    </div>
  );
}
