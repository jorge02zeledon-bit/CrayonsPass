"use client";

import { useMemo, useState } from "react";
import type { SchoolEvent } from "@/config/events";
import { formatPrice } from "@/config/events";
import { GRADES } from "@/config/grades";

type Row = { id: number; name: string; student: boolean; grade: string; room: string };

let nextId = 1;
const newRow = (student = false): Row => ({ id: nextId++, name: "", student, grade: "", room: "" });

export default function TicketForm({ event, canceled }: { event: SchoolEvent; canceled?: boolean }) {
  const [purchaserName, setPurchaserName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [rows, setRows] = useState<Row[]>(() => [newRow(false), newRow(true)]);
  const [error, setError] = useState<string | null>(canceled ? "Your checkout was canceled. Nothing was charged. You can try again below." : null);
  const [submitting, setSubmitting] = useState(false);

  const filled = rows.filter((r) => r.name.trim());
  const paid = filled.filter((r) => !r.student).length;
  const students = filled.filter((r) => r.student).length;
  const total = paid * event.priceCents;

  const price = useMemo(() => formatPrice(event.priceCents), [event.priceCents]);

  function update(id: number, patch: Partial<Row>) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  function remove(id: number) {
    setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (filled.length === 0) return setError("Please add at least one attendee name.");
    if (paid === 0) return setError("Every order needs at least one paying guest. Mark the parents or family members who are attending, and add students as free.");
    const noGrade = filled.find((r) => r.student && !r.grade);
    if (noGrade) return setError(`Please choose a grade for ${noGrade.name.trim()}.`);
    if (!purchaserName.trim()) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("Please enter a valid email address. Your ticket is sent there.");
    if (phone.replace(/\D/g, "").length < 7) return setError("Please enter a mobile number so we can reach you about the event.");
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          eventSlug: event.slug,
          purchaserName,
          email,
          phone,
          notes,
          attendees: filled.map((r) => ({ name: r.name, student: r.student, grade: r.student ? r.grade : undefined, room: r.student ? r.room : undefined })),
        }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Something went wrong.");
      window.location.href = data.url;
    } catch (err) {
      setError((err as Error).message);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-8" noValidate>
      {error && (
        <div role="alert" className="rounded-2xl border-2 border-cranberry-500/40 bg-cranberry-500/10 px-4 py-3 text-sm font-semibold text-cranberry-700">
          {error}
        </div>
      )}

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl text-pine-900">1. Who is coming?</h2>
        <p className="mt-1 text-sm text-ink-soft">
          List everyone attending, including Crayons students. Tick <strong>Crayons student</strong> for each child enrolled at the school so they are not charged.
        </p>

        <ul className="mt-5 space-y-3">
          {rows.map((r, i) => (
            <li key={r.id} className={`rounded-2xl border-2 p-3 ${r.student ? "border-holly/40 bg-holly/5" : "border-[#efe4cf] bg-snow/60"}`}>
              <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[1fr_auto_auto]">
                <input
                  className="input"
                  placeholder={r.student ? "Student's full name" : "Guest's full name"}
                  value={r.name}
                  onChange={(e) => update(r.id, { name: e.target.value })}
                  aria-label={`Attendee ${i + 1} name`}
                  autoComplete="off"
                />
                <div className="flex items-center justify-between gap-2 sm:contents">
                  <label className={`flex cursor-pointer select-none items-center gap-2 whitespace-nowrap rounded-full border-2 px-3 py-2 text-sm font-bold transition ${r.student ? "border-holly bg-holly text-snow" : "border-[#e5d7bf] bg-snow text-ink-soft"}`}>
                    <input type="checkbox" className="sr-only" checked={r.student} onChange={(e) => update(r.id, { student: e.target.checked })} />
                    <span aria-hidden="true">{r.student ? "🎒" : "👤"}</span>
                    {r.student ? "Crayons student · Free" : `Guest · ${price}`}
                  </label>
                  <button type="button" onClick={() => remove(r.id)} className="rounded-full px-2 py-1 text-xs font-bold text-ink-soft hover:text-cranberry-600" aria-label="Remove attendee">
                    ✕ Remove
                  </button>
                </div>
              </div>
              {r.student && (
                <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,160px)_1fr]">
                  <div>
                    <label className="label" htmlFor={`grade-${r.id}`}>Grade</label>
                    <select id={`grade-${r.id}`} className="input" value={r.grade} onChange={(e) => update(r.id, { grade: e.target.value })} required>
                      <option value="">Choose</option>
                      {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="label" htmlFor={`room-${r.id}`}>Teacher or room</label>
                    <input id={`room-${r.id}`} className="input" placeholder="Ms. Rivera, Rm 12" value={r.room} onChange={(e) => update(r.id, { room: e.target.value })} maxLength={40} />
                    <p className="mt-1 text-xs text-ink-soft">Helps us line up performers with their class.</p>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => setRows((rs) => [...rs, newRow(false)])} className="btn btn-ink !px-4 !py-2.5 !text-sm">
            + Add guest
          </button>
          <button type="button" onClick={() => setRows((rs) => [...rs, newRow(true)])} className="btn !border-2 !border-holly !bg-transparent !px-4 !py-2.5 !text-sm !text-holly hover:!bg-holly/10">
            + Add Crayons student
          </button>
        </div>
      </section>

      <section className="card p-5 sm:p-7">
        <h2 className="font-display text-2xl text-pine-900">2. Your contact details</h2>
        <p className="mt-1 text-sm text-ink-soft">We&apos;ll send your QR ticket to this email. Staff may use the phone number on event night.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="purchaserName">Your name <span className="text-cranberry-600">*</span></label>
            <input id="purchaserName" className="input" value={purchaserName} onChange={(e) => setPurchaserName(e.target.value)} autoComplete="name" required />
          </div>
          <div>
            <label className="label" htmlFor="email">Email <span className="text-cranberry-600">*</span></label>
            <input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" placeholder="you@example.com" required />
            <p className="mt-1 text-xs text-ink-soft">Your QR ticket link is sent here.</p>
          </div>
          <div>
            <label className="label" htmlFor="phone">Mobile number <span className="text-cranberry-600">*</span></label>
            <input id="phone" type="tel" className="input" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" placeholder="(555) 123-4567" required />
            <p className="mt-1 text-xs text-ink-soft">We text you if anything changes.</p>
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="notes">Notes <span className="font-normal text-ink-soft/70">(optional: accessibility needs, class name, anything else)</span></label>
            <textarea id="notes" className="input min-h-24" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={480} />
          </div>
        </div>
      </section>

      <section className="card overflow-hidden p-0">
        <div className="candy-stripe h-2" />
        <div className="p-5 sm:p-7">
          <h2 className="font-display text-2xl text-pine-900">3. Your total</h2>
          <dl className="mt-4 space-y-2 text-ink">
            <div className="flex justify-between"><dt>Guests × {price}</dt><dd className="font-bold">{paid} · {formatPrice(total)}</dd></div>
            <div className="flex justify-between"><dt>Crayons students</dt><dd className="font-bold text-holly">{students} · Free</dd></div>
            <div className="flex justify-between border-t border-[#e5d7bf] pt-3 text-lg"><dt className="font-display">Total due</dt><dd className="font-display text-2xl text-cranberry-600">{formatPrice(total)}</dd></div>
          </dl>
          <p className="mt-3 text-xs text-ink-soft">
            Students of Crayons Christian School are never charged. The {price} fee applies only to parents, family members and other guests. Payment is handled securely by Stripe on the next screen.
          </p>
          <button type="submit" disabled={submitting} className="btn btn-primary mt-6 w-full !py-4 !text-lg">
            {submitting ? "Opening secure checkout…" : `Continue to secure checkout · ${formatPrice(total)}`}
          </button>
        </div>
      </section>
    </form>
  );
}
