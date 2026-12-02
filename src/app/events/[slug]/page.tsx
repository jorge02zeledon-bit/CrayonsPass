import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { events, getEvent, formatPrice, localizeEvent } from "@/config/events";
import { Tree, Holly } from "@/components/Ornaments";
import { getDict } from "@/i18n/server";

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
  const base = getEvent(slug);
  if (!base) notFound();
  const { locale, t } = await getDict();
  const ev = localizeEvent(base, locale);

  const times = [ev.performersLabel, ev.arrivalLabel, ev.timeLabel];
  const schedule = t.events.schedule.map((s, i) => ({ ...s, time: times[i] }));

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

          <h2 className="mt-10 font-display text-2xl text-gold-300">{t.events.scheduleTitle}</h2>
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
            <h3 className="font-display text-xl text-gold-300">{t.events.performersTitle}</h3>
            <p className="mt-1 text-cream/85">{ev.arrivalNote}</p>
          </div>
        </div>

        <aside className="space-y-4 md:sticky md:top-4 md:self-start">
          <div className="card p-6">
            <Tree className="mx-auto h-32 w-28" />
            <h2 className="mt-2 text-center font-display text-2xl text-pine-900">{t.events.tickets}</h2>
            <dl className="mt-4 space-y-2 text-ink">
              <div className="flex justify-between"><dt>{t.events.familyGuests}</dt><dd className="font-bold">{formatPrice(ev.priceCents)} {t.common.each}</dd></div>
              <div className="flex justify-between"><dt>{t.tickets.crayonsStudents}</dt><dd className="font-bold text-holly">{t.common.free}</dd></div>
              <div className="flex justify-between"><dt>{t.common.showtime}</dt><dd className="font-bold">{ev.timeLabel}</dd></div>
              <div className="flex justify-between"><dt>{t.common.studentsArrive}</dt><dd className="font-bold">{ev.arrivalLabel}</dd></div>
              <div className="flex justify-between"><dt>{t.common.performersArrive}</dt><dd className="font-bold">{ev.performersLabel}</dd></div>
              <div className="flex justify-between gap-3"><dt>{t.events.where}</dt><dd className="text-right font-bold">{ev.venue}<span className="block text-xs font-normal text-ink-soft">{ev.venueAddress}</span></dd></div>
            </dl>
            <Link href={`/tickets/${ev.slug}`} className="btn btn-primary mt-6 w-full !py-4 !text-lg">🎟️ {t.nav.getTickets}</Link>
            <p className="mt-3 text-center text-xs text-ink-soft">{ev.studentExemption}</p>
          </div>
          <div className="card-dark p-5">
            <div className="flex items-center gap-2"><Holly className="h-7 w-11" /><h3 className="font-display text-lg text-gold-300">{t.events.haveTicket}</h3></div>
            <p className="mt-1 text-sm text-cream/80">{t.events.haveTicketText} <Link href="/find" className="underline">{t.events.findYourTicket}</Link> {t.events.haveTicketText2}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
