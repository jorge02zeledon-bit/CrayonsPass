import type { Metadata } from "next";
import Link from "next/link";
import { findOrdersByEmail, orderSummary } from "@/lib/orders";
import { stripeConfigured } from "@/lib/stripe";
import { localizeEvent } from "@/config/events";
import { getDict } from "@/i18n/server";
import { fmt } from "@/i18n/dictionaries";

export const metadata: Metadata = { title: "Find my ticket" };
export const dynamic = "force-dynamic";

export default async function FindPage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  const { locale, t: dict } = await getDict();
  const t = dict.find;
  const q = (email ?? "").trim();
  let results: Awaited<ReturnType<typeof findOrdersByEmail>> = [];
  let error: string | null = null;
  if (q) {
    if (!stripeConfigured()) error = t.unavailable;
    else {
      try { results = await findOrdersByEmail(q); } catch { error = t.error; }
    }
  }
  const n = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">{t.title}</h1>
      <p className="mt-2 text-cream/85">{t.lead}</p>
      <form className="card mt-6 flex flex-col gap-3 p-5 sm:flex-row" action="/find" method="get">
        <input name="email" type="email" required defaultValue={q} placeholder="you@example.com" className="input" autoComplete="email" />
        <button className="btn btn-primary !py-3">{t.search}</button>
      </form>
      {error && <p className="mt-4 rounded-xl bg-cranberry-500/20 p-3 text-sm text-cream">{error}</p>}
      {q && !error && (
        <div className="mt-6 space-y-3">
          {results.length === 0 ? (
            <p className="card p-5 text-ink-soft">{fmt(t.none, { email: q })}</p>
          ) : (
            results.map((o) => {
              const s = orderSummary(o);
              const ev = o.event ? localizeEvent(o.event, locale) : undefined;
              return (
                <Link key={o.id} href={`/t/${o.id}`} className="card block p-5 transition hover:-translate-y-0.5">
                  <p className="font-display text-xl text-pine-900">{ev?.name ?? o.eventSlug}</p>
                  <p className="text-sm text-ink-soft">{n(s.total, t.attendee, t.attendees)} · {n(s.guests, t.guest, t.guests)} · {n(s.students, t.student, t.students)}</p>
                  <p className="mt-2 text-sm font-bold text-cranberry-600">{dict.common.openTicket}</p>
                </Link>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
