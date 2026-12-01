import Link from "next/link";
import type { SchoolEvent } from "@/config/events";
import { formatPrice } from "@/config/events";
import type { Dict } from "@/i18n/dictionaries";

export default function EventCard({ event, t }: { event: SchoolEvent; t: Dict }) {
  return (
    <article className="card overflow-hidden">
      <div className="candy-stripe h-2" />
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="pill bg-pine-800 text-cream">{event.dateLabel}</span>
          <span className="pill bg-gold-300 text-pine-950">{event.timeLabel}</span>
        </div>
        <h3 className="mt-3 font-display text-2xl text-pine-900">{event.name}</h3>
        <p className="mt-1 text-ink-soft">{event.tagline}</p>
        <p className="mt-3 text-sm text-ink">
          <strong>{formatPrice(event.priceCents)}</strong> {t.common.perGuest} · {t.common.studentsFree}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={`/tickets/${event.slug}`} className="btn btn-primary !py-3 !text-base">{t.nav.getTickets}</Link>
          <Link href={`/events/${event.slug}`} className="btn btn-ink !py-3 !text-base">{t.common.details}</Link>
        </div>
      </div>
    </article>
  );
}
