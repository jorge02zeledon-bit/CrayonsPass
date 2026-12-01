import type Stripe from "stripe";
import { getStripe } from "./stripe";
import { getEvent, type SchoolEvent } from "@/config/events";

export type Attendee = { name: string; student: boolean; grade?: string; room?: string };
export type Order = {
  /** Checkout Session id, doubles as the ticket id */
  id: string;
  eventSlug: string;
  event?: SchoolEvent;
  purchaserName: string;
  email: string;
  phone: string;
  notes: string;
  attendees: Attendee[];
  paidCount: number;
  amountTotal: number;
  currency: string;
  paid: boolean;
  status: Stripe.Checkout.Session.Status | null;
  createdAt: number;
  /** attendee index -> unix seconds checked in */
  checkins: Record<number, number>;
  paymentIntentId: string | null;
  emailed: boolean;
};

const CHUNK = 450; // Stripe metadata values max 500 chars

export function encodeAttendees(attendees: Attendee[]): Record<string, string> {
  const compact = attendees.map((a) =>
    a.student
      ? [a.name.trim().slice(0, 80), 1, (a.grade ?? "").slice(0, 20), (a.room ?? "").slice(0, 40)]
      : [a.name.trim().slice(0, 80), 0],
  );
  const json = JSON.stringify(compact);
  const out: Record<string, string> = {};
  let i = 0;
  for (let p = 0; p < json.length; p += CHUNK) {
    out[`att_${i++}`] = json.slice(p, p + CHUNK);
  }
  out.att_n = String(i);
  return out;
}

export function decodeAttendees(meta: Record<string, string> | null | undefined): Attendee[] {
  if (!meta) return [];
  const n = Number(meta.att_n || 0);
  let json = "";
  for (let i = 0; i < n; i++) json += meta[`att_${i}`] ?? "";
  try {
    const arr = JSON.parse(json) as [string, number, string?, string?][];
    return arr.map(([name, s, grade, room]) => ({ name, student: s === 1, grade: grade || undefined, room: room || undefined }));
  } catch {
    return [];
  }
}

export function encodeCheckins(c: Record<number, number>): string {
  return Object.entries(c)
    .map(([i, t]) => `${i}:${t}`)
    .join(",");
}

export function decodeCheckins(s: string | undefined | null): Record<number, number> {
  const out: Record<number, number> = {};
  if (!s) return out;
  for (const part of s.split(",")) {
    const [i, t] = part.split(":");
    if (i !== "" && !Number.isNaN(Number(i))) out[Number(i)] = Number(t) || 0;
  }
  return out;
}

export function sessionToOrder(s: Stripe.Checkout.Session): Order {
  const m = s.metadata ?? {};
  const eventSlug = m.event ?? "";
  return {
    id: s.id,
    eventSlug,
    event: getEvent(eventSlug),
    purchaserName: m.purchaser_name ?? s.customer_details?.name ?? "",
    email: m.email ?? s.customer_details?.email ?? s.customer_email ?? "",
    phone: m.phone ?? s.customer_details?.phone ?? "",
    notes: m.notes ?? "",
    attendees: decodeAttendees(m),
    paidCount: Number(m.paid_count ?? 0),
    amountTotal: s.amount_total ?? 0,
    currency: s.currency ?? "usd",
    paid: s.payment_status === "paid" || s.payment_status === "no_payment_required",
    status: s.status,
    createdAt: s.created,
    checkins: decodeCheckins(m.checkins),
    paymentIntentId: typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id ?? null,
    emailed: m.emailed === "1",
  };
}

export function isTicketId(id: string): boolean {
  return /^cs_(live|test)_[A-Za-z0-9]+$/.test(id);
}

export async function getOrder(id: string): Promise<Order | null> {
  if (!isTicketId(id)) return null;
  try {
    const s = await getStripe().checkout.sessions.retrieve(id);
    if (!s.metadata?.event) return null;
    return sessionToOrder(s);
  } catch (e) {
    const err = e as { code?: string; statusCode?: number };
    if (err.statusCode === 404 || err.code === "resource_missing") return null;
    throw e;
  }
}

/** All completed (paid) orders, newest first. Fine for school-sized events. */
export async function listOrders(eventSlug?: string): Promise<Order[]> {
  const stripe = getStripe();
  const out: Order[] = [];
  for await (const s of stripe.checkout.sessions.list({ status: "complete", limit: 100 })) {
    if (!s.metadata?.event) continue;
    if (eventSlug && s.metadata.event !== eventSlug) continue;
    const o = sessionToOrder(s);
    if (o.paid) out.push(o);
  }
  return out;
}

export async function findOrdersByEmail(email: string, eventSlug?: string): Promise<Order[]> {
  const needle = email.trim().toLowerCase();
  if (!needle) return [];
  const all = await listOrders(eventSlug);
  return all.filter((o) => o.email.toLowerCase() === needle);
}

export async function setCheckin(id: string, attendeeIndex: number, present: boolean): Promise<Order> {
  const stripe = getStripe();
  const s = await stripe.checkout.sessions.retrieve(id);
  const current = decodeCheckins(s.metadata?.checkins);
  if (present) current[attendeeIndex] = Math.floor(Date.now() / 1000);
  else delete current[attendeeIndex];
  const updated = await stripe.checkout.sessions.update(id, {
    metadata: { checkins: encodeCheckins(current) },
  });
  return sessionToOrder(updated);
}

export async function setAllCheckins(id: string, present: boolean): Promise<Order> {
  const stripe = getStripe();
  const s = await stripe.checkout.sessions.retrieve(id);
  const attendees = decodeAttendees(s.metadata);
  const now = Math.floor(Date.now() / 1000);
  const next: Record<number, number> = {};
  if (present) attendees.forEach((_, i) => (next[i] = now));
  const updated = await stripe.checkout.sessions.update(id, { metadata: { checkins: encodeCheckins(next) } });
  return sessionToOrder(updated);
}

export async function markEmailed(id: string): Promise<void> {
  await getStripe().checkout.sessions.update(id, { metadata: { emailed: "1" } });
}

export function orderSummary(o: Order) {
  const total = o.attendees.length;
  const present = Object.keys(o.checkins).length;
  const students = o.attendees.filter((a) => a.student).length;
  return { total, present, students, guests: total - students };
}
