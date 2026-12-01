import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { events, getEvent, formatPrice } from "@/config/events";
import { Tree, Holly } from "@/components/Ornaments";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ev = getEvent(slug);
  return { title: ev ? ev.name : "Event" };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ev = getEvent(slug);
  if (!ev) notFound();

  const schedule = [
    { time: ev.arrivalLabel, what: "Performing students arrive and check in with their teachers", who: "Students" },
    { time: "6:00 PM", what: "Doors open for families and guests. Show your QR ticket at the entrance", who: "Guests" },
    { time: "6:50 PM", what: "Please be seated", who: "Everyone" },
    { time: ev.timeLabel, what: "The Christmas Play begins", who: "Everyone" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="pill bg-gold-300 text-pine-950">{ev.dateLabel}</p>
          <h1 className="mt-4 font-display text-4xl text-cream sm:text-5xl">{ev.name}</h1>
          <p className="mt-2 text-xl text-cream/85">{ev.tagline}</p>
          <div className="mt-6 space-y-4 text-cream/85">
            {ev.description.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <h2 className="mt-10 font-display text-2xl text-gold-300">Evening schedule</h2>
          <ol className="mt-4 space-y-3">
            {schedule.map((s) => (
              <li key={s.time + s.what} className="card-dark flex gap-4 p-4">
                <span className="w-20 shrink-0 font-display text-lg text-gold-300">{s.time}</span>
                <div>
                  <p className="text-cream">{s.what}</p>
                  <p className="text-xs uppercase tracking-widest text-cream/50">{s.who}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="card-dark mt-8 border-cranberry-500/40 p-5">
            <h3 className="font-display text-xl text-gold-300">⭐ Important for performers</h3>
            <p className="mt-1 text-cream/85">{ev.arrivalNote}</p>
          </div>
        </div>

        <aside className="space-y-4 md:sticky md:top-4 md:self-start">
          <div className="card p-6">
            <Tree className="mx-auto h-32 w-28" />
            <h2 className="mt-2 text-center font-display text-2xl text-pine-900">Tickets</h2>
            <dl className="mt-4 space-y-2 text-ink">
              <div className="flex justify-between"><dt>Parents, family &amp; guests</dt><dd className="font-bold">{formatPrice(ev.priceCents)} each</dd></div>
              <div className="flex justify-between"><dt>Crayons students</dt><dd className="font-bold text-holly">Free</dd></div>
              <div className="flex justify-between"><dt>Showtime</dt><dd className="font-bold">{ev.timeLabel}</dd></div>
              <div className="flex justify-between"><dt>Students arrive</dt><dd className="font-bold">{ev.arrivalLabel}</dd></div>
              <div className="flex justify-between"><dt>Where</dt><dd className="text-right font-bold">{ev.venue}</dd></div>
            </dl>
            <Link href={`/tickets/${ev.slug}`} className="btn btn-primary mt-6 w-full !py-4 !text-lg">🎟️ Get tickets</Link>
            <p className="mt-3 text-center text-xs text-ink-soft">{ev.studentExemption}</p>
          </div>
          <div className="card-dark p-5">
            <div className="flex items-center gap-2"><Holly className="h-7 w-11" /><h3 className="font-display text-lg text-gold-300">Already have a ticket?</h3></div>
            <p className="mt-1 text-sm text-cream/80">Open the link in your confirmation email, or <Link href="/find" className="underline">find your ticket</Link> with the email you used.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
