import type { Order } from "@/lib/orders";
import { site } from "@/config/site";

export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

/** Sends the ticket link via Resend. Safe no-op when not configured. */
export async function sendTicketEmail(order: Order, ticketUrl: string): Promise<boolean> {
  if (!emailConfigured() || !order.email || !order.event) return false;
  const ev = order.event;
  const attendees = order.attendees.map((a) => `<li>${escapeHtml(a.name)}${a.student ? ` <em>(Crayons student${[a.grade, a.room].filter(Boolean).map((x) => `, ${escapeHtml(x as string)}`).join("")}, free)</em>` : ""}</li>`).join("");
  const html = `
  <div style="font-family:Nunito,Arial,sans-serif;max-width:560px;margin:0 auto;background:#fff7e8;border-radius:16px;overflow:hidden;color:#1d1a16">
    <div style="background:#0b3324;padding:24px;text-align:center">
      <h1 style="margin:0;color:#ffe3a1;font-size:26px">🎄 Your tickets are confirmed</h1>
      <p style="margin:6px 0 0;color:#fff7e8">${escapeHtml(ev.name)} · ${escapeHtml(site.school)}</p>
    </div>
    <div style="padding:24px">
      <p>Hi ${escapeHtml(order.purchaserName)},</p>
      <p>Thank you! Here is your QR ticket for <strong>${escapeHtml(ev.dateLabel)}</strong> at <strong>${escapeHtml(ev.timeLabel)}</strong>. Please arrive by <strong>${escapeHtml(ev.arrivalLabel)}</strong>. Doors open for actors and performers at <strong>${escapeHtml(ev.performersLabel)}</strong> so they can get into costume.</p>
      <p><strong>Where:</strong> ${escapeHtml(ev.venue)}, ${escapeHtml(ev.venueAddress)}</p>
      <p style="text-align:center;margin:28px 0">
        <a href="${ticketUrl}" style="background:#d12a37;color:#fff;text-decoration:none;padding:14px 28px;border-radius:999px;font-weight:700;display:inline-block">Open my ticket</a>
      </p>
      <p><strong>Attendees on this ticket:</strong></p>
      <ul>${attendees}</ul>
      <p style="font-size:13px;color:#4a4238">Show the QR code on your ticket page at the entrance. On iPhone you can add it to Apple Wallet from the ticket page. Keep this email: the link is your ticket.</p>
      <p style="font-size:13px;color:#4a4238">Questions? Reply to this email or write to ${escapeHtml(site.contactEmail)}.</p>
    </div>
  </div>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: [order.email],
      reply_to: site.contactEmail,
      subject: `Your ${ev.shortName} tickets · ${site.school}`,
      html,
    }),
  });
  return res.ok;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}
