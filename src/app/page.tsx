import Link from "next/link";
import { getFeaturedEvent, formatPrice, events, localizeEvent } from "@/config/events";
import { Tree, Bauble, Holly, Gift, Candy, Star } from "@/components/Ornaments";
import EventCard from "@/components/EventCard";
import { site } from "@/config/site";
import { getDict } from "@/i18n/server";
import { fmt } from "@/i18n/dictionaries";

export default async function HomePage() {
  const { locale, t } = await getDict();
  const ev = localizeEvent(getFeaturedEvent(), locale);
  const others = events.filter((e) => e.slug !== ev.slug).map((e) => localizeEvent(e, locale));
  const price = formatPrice(ev.priceCents);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Bauble className="absolute -left-4 top-6 hidden h-24 w-20 rotate-[-12deg] opacity-80 md:block float" />
        <Bauble color="#2f8a5a" className="absolute right-6 top-2 hidden h-20 w-16 rotate-[10deg] opacity-80 lg:block float" />
        <Candy className="absolute right-[18%] top-24 hidden h-24 w-12 rotate-[20deg] opacity-70 lg:block" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-[1.25fr_1fr] md:pt-16">
          <div>
            <p className="pill bg-cranberry-600 text-snow shadow-lg">
              <Star className="h-4 w-4 text-gold-300" /> {t.home.nowOnSale}
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
              <span className="text-shimmer">{t.home.title}</span>
              <span className="mt-2 block text-3xl font-medium text-cream/90 sm:text-4xl">{fmt(t.home.at, { school: site.school })}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-cream/85">{ev.tagline}. {t.home.lead}</p>

            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { k: t.common.date, v: t.home.dateShort },
                { k: t.common.showtime, v: ev.timeLabel },
                { k: t.common.studentsArrive, v: ev.arrivalLabel },
                { k: t.common.guests, v: `${price} ${t.common.each}` },
              ].map((x) => (
                <div key={x.k} className="card-dark px-4 py-3">
                  <dt className="text-[11px] uppercase tracking-widest text-gold-300/90">{x.k}</dt>
                  <dd className="font-display text-xl text-cream">{x.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={`/tickets/${ev.slug}`} className="btn btn-primary !px-8 !py-4 !text-lg">🎟️ {t.nav.getTickets}</Link>
              <Link href={`/events/${ev.slug}`} className="btn btn-outline">{t.common.eventDetails}</Link>
            </div>
            <p className="mt-4 text-sm text-cream/70">
              <span className="mr-1">🎒</span> {t.home.studentsNote} <strong className="text-gold-300">{t.common.free.toLowerCase()}</strong>{fmt(t.home.studentsNote2, { price })}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-0 -z-10 rounded-full bg-gold-400/20 blur-3xl" />
            <div className="card relative overflow-hidden p-6 text-center">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cranberry-500/15" />
              <Tree className="mx-auto h-48 w-40 float" />
              <div className="mt-2 flex items-center justify-center gap-3">
                <Gift className="h-9 w-9" />
                <Gift className="h-9 w-9" color="#1f7a48" />
                <Gift className="h-9 w-9" color="#e8b84a" />
              </div>
              <p className="mt-4 font-display text-2xl text-pine-900">{ev.dateLabel}</p>
              <p className="text-ink-soft">{t.common.studentsArrive} {ev.arrivalLabel} · {t.common.show} {ev.timeLabel}</p>
              <p className="mt-2 font-semibold text-pine-900">📍 {ev.venue}</p>
              <p className="text-sm text-ink-soft">{ev.venueAddress}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ev.highlights.map((h) => (
            <div key={h.title} className="card-dark p-5">
              <div className="text-3xl" aria-hidden="true">{h.icon}</div>
              <h3 className="mt-2 font-display text-lg text-gold-300">{h.title}</h3>
              <p className="mt-1 text-sm text-cream/80">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{t.home.howTitle}</h2>
          <Holly className="h-10 w-16" />
        </div>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {t.home.steps.map((s, i) => (
            <li key={i} className="card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-cranberry-600 font-display text-lg text-snow">{i + 1}</span>
              <h3 className="mt-3 font-display text-xl text-pine-900">{s.t}</h3>
              <p className="mt-1 text-sm text-ink-soft">{fmt(s.d, { price })}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Student policy */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="card-dark flex flex-col items-start gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="text-5xl" aria-hidden="true">🎒</div>
          <div className="flex-1">
            <h2 className="font-display text-2xl text-gold-300">{t.home.policyTitle}</h2>
            <p className="mt-1 text-cream/85">{ev.studentExemption} {t.home.policyNote}</p>
          </div>
          <Link href={`/tickets/${ev.slug}`} className="btn btn-gold">{t.nav.getTickets}</Link>
        </div>
      </section>

      {others.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl text-cream">{t.home.moreEvents}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {others.map((e) => <EventCard key={e.slug} event={e} t={t} />)}
          </div>
        </section>
      )}
    </>
  );
}
