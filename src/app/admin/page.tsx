import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isStaff } from "@/lib/admin-auth";
import { events, getFeaturedEvent } from "@/config/events";
import AdminDashboard from "@/components/AdminDashboard";
import Link from "next/link";

export const metadata: Metadata = { title: "Staff · Orders", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ event?: string }> }) {
  if (!(await isStaff())) redirect("/admin/login");
  const { event } = await searchParams;
  const ev = events.find((e) => e.slug === event) ?? getFeaturedEvent();
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {events.length > 1 && (
        <nav className="mb-4 flex gap-2">
          {events.map((e) => (
            <Link key={e.slug} href={`/admin?event=${e.slug}`} className={`pill ${e.slug === ev.slug ? "bg-gold-300 text-pine-950" : "bg-pine-950/60 text-cream"}`}>{e.shortName}</Link>
          ))}
        </nav>
      )}
      <AdminDashboard eventSlug={ev.slug} eventName={ev.name} />
    </div>
  );
}
