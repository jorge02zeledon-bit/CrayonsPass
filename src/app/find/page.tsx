import type { Metadata } from "next";
import Link from "next/link";
import { findOrdersByEmail, orderSummary } from "@/lib/orders";
import { stripeConfigured } from "@/lib/stripe";

export const metadata: Metadata = { title: "Find my ticket" };
export const dynamic = "force-dynamic";

export default async function FindPage({ searchParams }: { searchParams: Promise<{ email?: string }> }) {
  const { email } = await searchParams;
  const q = (email ?? "").trim();
  let results: Awaited<ReturnType<typeof findOrdersByEmail>> = [];
  let error: string | null = null;
  if (q) {
    if (!stripeConfigured()) error = "Ticket lookup is not available yet.";
    else {
      try { results = await findOrdersByEmail(q); } catch { error = "We couldn't look that up right now. Please try again."; }
    }
  }
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">Find my ticket</h1>
      <p className="mt-2 text-cream/85">Enter the email address you used at checkout and we&apos;ll list your tickets.</p>
      <form className="card mt-6 flex flex-col gap-3 p-5 sm:flex-row" action="/find" method="get">
        <input name="email" type="email" required defaultValue={q} placeholder="you@example.com" className="input" autoComplete="email" />
        <button className="btn btn-primary !py-3">Search</button>
      </form>
      {error && <p className="mt-4 rounded-xl bg-cranberry-500/20 p-3 text-sm text-cream">{error}</p>}
      {q && !error && (
        <div className="mt-6 space-y-3">
          {results.length === 0 ? (
            <p className="card p-5 text-ink-soft">No paid tickets found for <strong>{q}</strong>. Check the spelling, or it may take a minute after payment. If you paid moments ago, open the link on your confirmation page.</p>
          ) : (
            results.map((o) => {
              const s = orderSummary(o);
              return (
                <Link key={o.id} href={`/t/${o.id}`} className="card block p-5 transition hover:-translate-y-0.5">
                  <p className="font-display text-xl text-pine-900">{o.event?.name ?? o.eventSlug}</p>
                  <p className="text-sm text-ink-soft">{s.total} attendee{s.total === 1 ? "" : "s"} · {s.guests} guest{s.guests === 1 ? "" : "s"} · {s.students} student{s.students === 1 ? "" : "s"}</p>
                  <p className="mt-2 text-sm font-bold text-cranberry-600">Open ticket →</p>
                </Link>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
