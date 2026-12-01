import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <div className="text-6xl" aria-hidden="true">🎄</div>
      <h1 className="mt-4 font-display text-4xl text-cream">We couldn&apos;t find that page</h1>
      <p className="mt-2 text-cream/80">The link may be wrong or the ticket may not exist. Try finding your ticket with your email.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/find" className="btn btn-outline">Find my ticket</Link>
      </div>
    </div>
  );
}
