import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { events, getEvent, formatPrice } from "@/config/events";
import TicketForm from "@/components/TicketForm";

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
  const ev = getEvent(slug);
  if (!ev) notFound();
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href={`/events/${ev.slug}`} className="text-sm text-cream/70 hover:text-cream">← {ev.name}</Link>
      <h1 className="mt-3 font-display text-4xl text-cream sm:text-5xl">Get your tickets</h1>
      <p className="mt-2 text-cream/85">
        {ev.dateLabel} · Show at {ev.timeLabel} · Students arrive by {ev.arrivalLabel}
      </p>
      <div className="card-dark mt-6 flex items-start gap-3 p-4">
        <span className="text-2xl" aria-hidden="true">🎒</span>
        <p className="text-sm text-cream/85">
          <strong className="text-gold-300">Student policy:</strong> {ev.studentExemption} List students on your order so your family is checked in together. Guests are {formatPrice(ev.priceCents)} each.
        </p>
      </div>
      <div className="mt-8">
        <TicketForm event={ev} canceled={canceled === "1"} />
      </div>
    </div>
  );
}
