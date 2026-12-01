import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Holly, Gift } from "@/components/Ornaments";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Holly className="h-12 w-20" />
      <h1 className="mt-2 font-display text-4xl text-cream sm:text-5xl">About {site.school}</h1>
      <div className="card mt-8 space-y-4 p-6 text-ink sm:p-8">
        <p>
          {site.school} is a close-knit Christian school community where children learn, grow and shine. Our events bring families together to celebrate what our students have been working on, and the Christmas Play is the highlight of the year.
        </p>
        <p>
          CrayonsPass is the school&apos;s official ticketing site. It lets families reserve seats in a minute, keeps students free, and gives our volunteers a simple QR check-in at the door so the line keeps moving on a cold December evening.
        </p>
        <h2 className="font-display text-2xl text-pine-900">Our events</h2>
        <p>
          We started with the Christmas Play, and more school events will appear on CrayonsPass as they are announced. Keep an eye on the <Link href="/events" className="font-bold text-cranberry-600 underline">events page</Link> and your school newsletter.
        </p>
        <h2 className="font-display text-2xl text-pine-900">Where the money goes</h2>
        <p>
          Guest ticket fees help cover costumes, sets, sound and the little touches that make each production special. Thank you for supporting our students.
        </p>
        <div className="flex items-center gap-3 pt-2"><Gift className="h-9 w-9" /><Gift className="h-9 w-9" color="#1f7a48" /><Gift className="h-9 w-9" color="#e8b84a" /></div>
      </div>
    </div>
  );
}
