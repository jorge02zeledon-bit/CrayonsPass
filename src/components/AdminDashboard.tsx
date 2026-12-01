"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import OrderCheckin, { type ClientOrder } from "./OrderCheckin";
import { formatPrice } from "@/config/events";

export default function AdminDashboard({ eventSlug, eventName }: { eventSlug: string; eventName: string }) {
  const [orders, setOrders] = useState<ClientOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "done">("all");
  const [updated, setUpdated] = useState<Date | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/orders?event=${encodeURIComponent(eventSlug)}`, { cache: "no-store" });
      const data = (await res.json()) as { orders?: ClientOrder[]; error?: string };
      if (!res.ok || !data.orders) throw new Error(data.error || "Failed to load");
      setOrders(data.orders);
      setError(null);
      setUpdated(new Date());
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [eventSlug]);

  useEffect(() => {
    queueMicrotask(load);
    const t = setInterval(load, 15000);
    return () => clearInterval(t);
  }, [load]);

  const stats = useMemo(() => {
    let attendees = 0, present = 0, guests = 0, students = 0, revenue = 0;
    for (const o of orders) {
      attendees += o.attendees.length;
      present += Object.keys(o.checkins).length;
      guests += o.attendees.filter((a) => !a.student).length;
      students += o.attendees.filter((a) => a.student).length;
      revenue += o.amountTotal;
    }
    return { orders: orders.length, attendees, present, guests, students, revenue };
  }, [orders]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return orders.filter((o) => {
      const p = Object.keys(o.checkins).length;
      if (filter === "pending" && p === o.attendees.length) return false;
      if (filter === "done" && p !== o.attendees.length) return false;
      if (!needle) return true;
      return (
        o.purchaserName.toLowerCase().includes(needle) ||
        o.email.toLowerCase().includes(needle) ||
        o.phone.toLowerCase().includes(needle) ||
        o.id.toLowerCase().endsWith(needle) ||
        o.attendees.some((a) => a.name.toLowerCase().includes(needle) || (a.grade ?? "").toLowerCase().includes(needle) || (a.room ?? "").toLowerCase().includes(needle))
      );
    });
  }, [orders, q, filter]);

  function replace(o: ClientOrder) {
    setOrders((os) => os.map((x) => (x.id === o.id ? o : x)));
  }

  function exportCsv() {
    const rows = [["Order", "Purchaser", "Email", "Phone", "Attendee", "Type", "Grade", "Teacher/Room", "Checked in", "Notes", "Paid"]];
    for (const o of orders) {
      o.attendees.forEach((a, i) => {
        rows.push([o.id, o.purchaserName, o.email, o.phone, a.name, a.student ? "Student" : "Guest", a.grade ?? "", a.room ?? "", o.checkins[i] ? new Date(o.checkins[i] * 1000).toISOString() : "", o.notes, (o.amountTotal / 100).toFixed(2)]);
      });
    }
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = `${eventSlug}-attendees.csv`;
    a.click();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-cream">{eventName}</h1>
          <p className="text-sm text-cream/70">Orders and check-in{updated ? ` · updated ${updated.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : ""} · refreshes every 15s</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/scan" className="btn btn-gold !py-2.5 !text-sm">📷 Open scanner</Link>
          <button type="button" onClick={exportCsv} className="btn btn-outline !py-2.5 !text-sm">Export CSV</button>
          <form method="post" action="/api/admin/logout"><button className="btn btn-outline !py-2.5 !text-sm">Sign out</button></form>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ["Orders", stats.orders],
          ["Attendees", stats.attendees],
          ["Checked in", `${stats.present}`],
          ["Guests", stats.guests],
          ["Students", stats.students],
          ["Collected", formatPrice(stats.revenue)],
        ].map(([k, v]) => (
          <div key={String(k)} className="card-dark px-4 py-3">
            <p className="text-[11px] uppercase tracking-widest text-gold-300/90">{k}</p>
            <p className="font-display text-2xl text-cream">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, email, phone or ticket #" className="input" />
        <div className="flex gap-1 rounded-full bg-pine-950/60 p-1">
          {(["all", "pending", "done"] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-sm font-bold capitalize ${filter === f ? "bg-gold-300 text-pine-950" : "text-cream/80"}`}>
              {f === "done" ? "Checked in" : f === "pending" ? "Not yet" : "All"}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="mt-4 rounded-xl bg-cranberry-500/20 p-3 text-sm text-cream">{error}</p>}
      {loading ? (
        <p className="mt-8 text-cream/70">Loading orders…</p>
      ) : shown.length === 0 ? (
        <p className="mt-8 text-cream/70">{orders.length === 0 ? "No paid orders yet." : "No orders match."}</p>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {shown.map((o) => <OrderCheckin key={o.id} order={o} onUpdate={replace} compact />)}
        </div>
      )}
    </div>
  );
}
