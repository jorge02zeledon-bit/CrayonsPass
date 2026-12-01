import Link from "next/link";
import { site } from "@/config/site";
import { Holly } from "./Ornaments";
import { getDict } from "@/i18n/server";
import { fmt } from "@/i18n/dictionaries";
import { customTracks, musicCredit } from "@/config/music";

export default async function Footer() {
  const { locale, t } = await getDict();
  return (
    <footer className="relative z-10 mt-20 border-t border-gold-300/15 bg-pine-950/70 no-print">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <Holly className="h-8 w-12" />
            <span className="font-display text-xl text-cream">CrayonsPass</span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-cream/70">{fmt(t.footer.blurb, { school: site.school })}</p>
        </div>
        <div>
          <h3 className="font-display text-lg text-gold-300">{t.footer.explore}</h3>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li><Link className="hover:text-cream" href="/events">{t.footer.upcoming}</Link></li>
            <li><Link className="hover:text-cream" href="/find">{t.nav.find}</Link></li>
            <li><Link className="hover:text-cream" href="/about">{t.footer.aboutSchool}</Link></li>
            <li><Link className="hover:text-cream" href="/faq">{t.footer.faqs}</Link></li>
            <li><Link className="hover:text-cream" href="/contact">{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-gold-300">{t.footer.questions}</h3>
          <p className="mt-3 text-sm text-cream/80">
            {t.footer.email} <a className="underline decoration-gold-300/50 hover:text-cream" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            {site.contactPhone ? <> {t.footer.orCall} <a className="underline decoration-gold-300/50" href={`tel:${site.contactPhone}`}>{site.contactPhone}</a></> : null}.
          </p>
          <p className="mt-4 text-xs text-cream/50">
            {t.footer.payments} <Link href="/admin" className="underline">{t.footer.checkin}</Link>
          </p>
        </div>
      </div>
      <div className="candy-stripe h-2 w-full opacity-80" />
      <p className="py-3 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} {site.school}. {t.footer.rights}
        {customTracks.length > 0 && (
          <span className="block pt-1">
            {musicCredit[locale]} <a href={musicCredit.url} className="underline" rel="license noopener" target="_blank">CC BY 4.0</a>
          </span>
        )}
      </p>
    </footer>
  );
}
