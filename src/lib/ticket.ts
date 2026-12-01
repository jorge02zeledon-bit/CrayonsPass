import { site } from "@/config/site";

export function ticketUrl(id: string): string {
  return `${site.url.replace(/\/$/, "")}/t/${id}`;
}

/** Extracts a ticket id from scanned QR text (a ticket URL or a bare id). */
export function parseTicketId(text: string): string | null {
  const t = text.trim();
  const m = t.match(/cs_(?:live|test)_[A-Za-z0-9]+/);
  return m ? m[0] : null;
}

export function shortCode(id: string): string {
  return id.slice(-8).toUpperCase();
}
