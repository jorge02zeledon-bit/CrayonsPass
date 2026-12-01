"use client";

import { useState } from "react";
import type { Order } from "@/lib/orders";
import { shortCode } from "@/lib/ticket";

export type ClientOrder = Omit<Order, "event"> & { event?: { name: string; slug: string; shortName: string } };

export default function OrderCheckin({ order, onUpdate, compact = false }: { order: ClientOrder; onUpdate: (o: ClientOrder) => void; compact?: boolean }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const present = Object.keys(order.checkins).length;
  const total = order.attendees.length;

  async function toggle(index: number | "all", value: boolean) {
    setBusy(String(index));
    setErr(null);
    try {
      const res = await fetch("/api/admin/checkin", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: order.id, index, present: value }) });
      const data = (await res.json()) as { order?: ClientOrder; error?: string };
      if (!res.ok || !data.order) throw new Error(data.error || "Failed");
      onUpdate(data.order);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className={`card ${compact ? "p-4" : "p-5"}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-display text-xl text-pine-900">{order.purchaserName}</p>
          <p className="text-xs text-ink-soft">#{shortCode(order.id)} · {order.email}{order.phone ? ` · ${order.phone}` : ""}</p>
        </div>
        <span className={`pill ${present === total ? "bg-holly text-snow" : present > 0 ? "bg-gold-300 text-pine-950" : "bg-[#efe4cf] text-ink-soft"}`}>
          {present}/{total} checked in
        </span>
      </div>
      {order.notes && <p className="mt-2 rounded-xl bg-cream-100 p-2 text-xs text-ink-soft"><strong>Note:</strong> {order.notes}</p>}
      {err && <p className="mt-2 text-sm font-bold text-cranberry-600">{err}</p>}
      <ul className="mt-3 divide-y divide-[#efe4cf]">
        {order.attendees.map((a, i) => {
          const on = order.checkins[i] !== undefined;
          return (
            <li key={i} className="flex items-center justify-between gap-3 py-2">
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{a.name}</p>
                <p className="text-[11px] uppercase tracking-widest text-ink-soft">{a.student ? ["Student", a.grade, a.room].filter(Boolean).join(" · ") : "Guest"}{on ? ` · in at ${new Date(order.checkins[i] * 1000).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : ""}</p>
              </div>
              <button
                type="button"
                disabled={busy !== null}
                onClick={() => toggle(i, !on)}
                className={`btn !px-4 !py-2 !text-sm ${on ? "!bg-holly !text-snow" : "btn-ink !bg-[#efe4cf] !text-ink"}`}
                aria-pressed={on}
              >
                {busy === String(i) ? "…" : on ? "✓ Present" : "Mark present"}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex gap-2">
        <button type="button" disabled={busy !== null || present === total} onClick={() => toggle("all", true)} className="btn btn-primary flex-1 !py-2.5 !text-sm">
          {busy === "all" ? "Saving…" : "Check in everyone"}
        </button>
        <button type="button" disabled={busy !== null || present === 0} onClick={() => toggle("all", false)} className="btn btn-outline !border-ink/20 !py-2.5 !text-sm !text-ink-soft">
          Clear
        </button>
      </div>
    </div>
  );
}
