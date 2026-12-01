import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isStaff } from "@/lib/admin-auth";
import QrScanner from "@/components/QrScanner";

export const metadata: Metadata = { title: "Staff · Scanner", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function ScanPage() {
  if (!(await isStaff())) redirect("/admin/login?next=/admin/scan");
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-3xl text-cream">Ticket scanner</h1>
        <Link href="/admin" className="btn btn-outline !py-2 !text-sm">Orders list</Link>
      </div>
      <QrScanner />
    </div>
  );
}
