import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { getOrder, markEmailed, orderSummary } from "@/lib/orders";
import { stripeConfigured } from "@/lib/stripe";
import { ticketUrl, shortCode } from "@/lib/ticket";
import { appleWalletConfigured } from "@/lib/wallet/apple";
import { googleWalletConfigured } from "@/lib/wallet/google";
import { sendTicketEmail, emailConfigured } from "@/lib/email";
import { formatPrice } from "@/config/events";
import { site } from "@/config/site";
import { Holly, Star } from "@/components/Ornaments";
import WalletButtons from "@/components/WalletButtons";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Your ticket", robots: { index: false, follow: false } };

export default async function TicketPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ welcome?: string }> }) {
  const { id } = await params;
  const { welcome } = await searchParams;
  if (!stripeConfigured()) notFound();
  const order = await getOrder(id);
  if (!order || !order.event) notFound();
  const ev = order.event;

  if (!order.paid) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <div className="card p-8">
          <div className="text-5xl" aria-hidden="true">⏳</div>
          <h1 className="mt-3 font-display text-3xl text-pine-900">Payment not completed</h1>
          <p className="mt-2 text-ink-soft">This order hasn&apos;t been paid yet, so no ticket has been issued. If you just paid, wait a moment and refresh. Otherwise you can start again.</p>
          <Link href={`/tickets/${ev.slug}`} className="btn btn-primary mt-6">Get tickets</Link>
        </div>
      </div>
    );
  }

  const url = ticketUrl(order.id);
  const qr = await QRCode.toDataURL(url, { errorCorrectionLevel: "M", margin: 1, width: 520, color: { dark: "#0b3324", light: "#ffffff" } });
  const s = orderSummary(order);

  if (welcome === "1" && !order.emailed && emailConfigured()) {
    try {
      if (await sendTicketEmail(order, url)) await markEmailed(order.id);
    } catch (e) {
      console.error("ticket email failed", e);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {welcome === "1" && (
        <div className="no-print card-dark mb-6 flex items-center gap-3 border-gold-300/40 p-4">
          <span className="text-3xl" aria-hidden="true">🎉</span>
          <div>
            <p className="font-display text-xl text-gold-300">You&apos;re all set, {order.purchaserName.split(" ")[0]}!</p>
            <p className="text-sm text-cream/85">Payment received. Save this page: the link is your ticket. {emailConfigured() ? `We also emailed it to ${order.email}.` : `Bookmark it or add it to your wallet below.`}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
        {/* Ticket */}
        <article className="card ticket-edge overflow-hidden" aria-label="Your ticket">
          <div className="bg-pine-900 px-6 py-5 text-cream">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-display text-lg"><Star className="h-5 w-5 text-gold-300" /> CrayonsPass</span>
              <span className="pill bg-gold-300 text-pine-950">#{shortCode(order.id)}</span>
            </div>
            <h1 className="mt-3 font-display text-2xl leading-tight">{ev.name}</h1>
            <p className="text-cream/80">{site.school}</p>
          </div>
          <div className="px-6 py-5">
            <div className="mx-auto w-full max-w-[280px] rounded-2xl border-4 border-dashed border-[#e5d7bf] bg-snow p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} alt="QR code for your ticket" width={520} height={520} className="h-auto w-full" />
            </div>
            <p className="mt-3 text-center text-xs text-ink-soft">Show this code at the entrance. One scan checks in everyone below.</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div><dt className="text-[11px] uppercase tracking-widest text-ink-soft">Date</dt><dd className="font-display text-lg text-pine-900">{ev.dateLabel}</dd></div>
              <div><dt className="text-[11px] uppercase tracking-widest text-ink-soft">Showtime</dt><dd className="font-display text-lg text-pine-900">{ev.timeLabel}</dd></div>
              <div><dt className="text-[11px] uppercase tracking-widest text-ink-soft">Students arrive</dt><dd className="font-display text-lg text-cranberry-600">{ev.arrivalLabel}</dd></div>
              <div><dt className="text-[11px] uppercase tracking-widest text-ink-soft">Party</dt><dd className="font-display text-lg text-pine-900">{s.total} {s.total === 1 ? "person" : "people"}</dd></div>
            </dl>
            <div className="mt-4 border-t border-dashed border-[#e5d7bf] pt-4">
              <p className="text-[11px] uppercase tracking-widest text-ink-soft">Attendees</p>
              <ul className="mt-1 space-y-1">
                {order.attendees.map((a, i) => (
                  <li key={i} className="flex items-center justify-between gap-2 text-ink">
                    <span>
                      {a.name}
                      {a.student && (a.grade || a.room) && <span className="block text-xs text-ink-soft">{[a.grade, a.room].filter(Boolean).join(" · ")}</span>}
                    </span>
                    <span className={`pill !py-0.5 text-[11px] ${a.student ? "bg-holly/15 text-holly" : "bg-cranberry-500/10 text-cranberry-700"}`}>{a.student ? "Student · Free" : `Guest · ${formatPrice(ev.priceCents)}`}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-4 text-xs text-ink-soft">Order for {order.purchaserName} · {order.email} · Paid {formatPrice(order.amountTotal)}</p>
          </div>
        </article>

        {/* Actions */}
        <div className="space-y-4">
          <WalletButtons
            id={order.id}
            apple={appleWalletConfigured()}
            google={googleWalletConfigured()}
          />
          <div className="card-dark p-5">
            <div className="flex items-center gap-2"><Holly className="h-7 w-11" /><h2 className="font-display text-xl text-gold-300">Event night</h2></div>
            <ul className="mt-3 space-y-2 text-sm text-cream/85">
              <li>⭐ <strong>Students:</strong> {ev.arrivalNote}</li>
              <li>🚪 <strong>Guests:</strong> doors open at 6:00 PM. Please be seated by 6:50 PM for the {ev.timeLabel} show.</li>
              <li>📍 <strong>Where:</strong> {ev.venue}, {ev.venueAddress}</li>
              <li>📱 <strong>At the door:</strong> open this page (or your wallet pass) and show the QR code. Staff will check in each name on your order.</li>
            </ul>
          </div>
          <div className="card-dark p-5 text-sm text-cream/80">
            <p>Need help? Email <a className="underline" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. Lost this link? Use <Link href="/find" className="underline">Find my ticket</Link>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
