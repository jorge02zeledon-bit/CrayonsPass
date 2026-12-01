import Link from "next/link";
import { site } from "@/config/site";
import { Holly } from "./Ornaments";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 border-t border-gold-300/15 bg-pine-950/70 no-print">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Holly className="h-8 w-12" />
            <span className="font-display text-xl text-cream">CrayonsPass</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-cream/70">
            The official event ticketing site for {site.school}. Made with love for our families.
          </p>
        </div>
        <div>
          <h3 className="font-display text-lg text-gold-300">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li><Link className="hover:text-cream" href="/events">Upcoming events</Link></li>
            <li><Link className="hover:text-cream" href="/find">Find my ticket</Link></li>
            <li><Link className="hover:text-cream" href="/about">About the school</Link></li>
            <li><Link className="hover:text-cream" href="/faq">FAQs</Link></li>
            <li><Link className="hover:text-cream" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-gold-300">Questions?</h3>
          <p className="mt-3 text-sm text-cream/80">
            Email <a className="underline decoration-gold-300/50 hover:text-cream" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            {site.contactPhone ? <> or call <a className="underline decoration-gold-300/50" href={`tel:${site.contactPhone}`}>{site.contactPhone}</a></> : null}.
          </p>
          <p className="mt-4 text-xs text-cream/50">
            Payments are processed securely by Stripe. Staff: <Link href="/admin" className="underline">check-in</Link>
          </p>
        </div>
      </div>
      <div className="candy-stripe h-2 w-full opacity-80" />
      <p className="py-3 text-center text-xs text-cream/50">© {new Date().getFullYear()} {site.school}. All rights reserved.</p>
    </footer>
  );
}
