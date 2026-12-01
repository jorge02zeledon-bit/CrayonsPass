import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { events, getEvent, formatPrice, localizeEvent } from "@/config/events";
import TicketForm from "@/components/TicketForm";
import { getDict } from "@/i18n/server";
import { fmt } from "@/i18n/dictionaries";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ev = getEvent(slug);
  return { title: ev ? `Tickets · ${ev.shortName}` : "Tickets" };
}

export default async function TicketsPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ canceled?: string }> }) {
  const { slug } = await params;
  const { canceled } = await searchParams;
  const base = getEvent(slug);
  if (!base) notFound();
  const { locale, t } = await getDict();
  const ev = localizeEvent(base, locale);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href={`/events/${ev.slug}`} className="text-sm text-cream/70 hover:text-cream">← {ev.name}</Link>
      <h1 className="mt-3 font-display text-4xl text-cream sm:text-5xl">{t.tickets.title}</h1>
      <p className="mt-2 text-cream/85">
        {ev.dateLabel} · {t.tickets.showAt} {ev.timeLabel} · {t.tickets.arriveBy} {ev.arrivalLabel}
      </p>
      <div className="card-dark mt-6 flex items-start gap-3 p-4">
        <span className="text-2xl" aria-hidden="true">🎒</span>
        <p className="text-sm text-cream/85">
          <strong className="text-gold-300">{t.tickets.policy}</strong> {ev.studentExemption} {fmt(t.tickets.policyExtra, { price: formatPrice(ev.priceCents) })}
        </p>
      </div>
      <div className="mt-8">
        <TicketForm event={ev} canceled={canceled === "1"} />
      </div>
    </div>
  );
}
