import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminConfigured, isStaff } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Staff sign in", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  const { error, next } = await searchParams;
  if (await isStaff()) redirect(next && next.startsWith("/admin") ? next : "/admin");
  return (
    <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">
      <div className="card p-6">
        <h1 className="font-display text-2xl text-pine-900">Staff check-in</h1>
        <p className="mt-1 text-sm text-ink-soft">Enter the staff passcode to open the scanner and the orders list.</p>
        {!adminConfigured() && <p className="mt-3 rounded-xl bg-cranberry-500/10 p-3 text-sm text-cranberry-700">Staff access isn&apos;t set up yet. Add an ADMIN_PASSCODE in the site settings.</p>}
        {error && <p className="mt-3 rounded-xl bg-cranberry-500/10 p-3 text-sm text-cranberry-700">That passcode didn&apos;t match. Try again.</p>}
        <form method="post" action="/api/admin/login" className="mt-4 space-y-3">
          <input type="hidden" name="next" value={next ?? "/admin"} />
          <input name="passcode" type="password" className="input" placeholder="Passcode" autoFocus autoComplete="current-password" required />
          <button className="btn btn-primary w-full">Sign in</button>
        </form>
      </div>
    </div>
  );
}
