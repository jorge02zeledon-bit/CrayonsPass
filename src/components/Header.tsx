import Link from "next/link";
import Lights from "./Lights";
import { Star } from "./Ornaments";
import { getFeaturedEvent } from "@/config/events";
import { getDict } from "@/i18n/server";
import { LanguageToggle } from "@/i18n/client";

export default async function Header() {
  const featured = getFeaturedEvent();
  const { t } = await getDict();
  const nav = [
    { href: "/", label: t.nav.home },
    { href: "/events", label: t.nav.events },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];
  const toggleClass = "whitespace-nowrap rounded-full border border-gold-300/40 px-3 py-1.5 text-sm font-semibold text-gold-300 transition hover:bg-gold-300/10";
  return (
    <header className="relative z-20 no-print">
      <Lights />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label="CrayonsPass home">
          <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-cranberry-500 to-cranberry-700 shadow-lg">
            <Star className="h-6 w-6 text-gold-300" />
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-gold-400 shadow-glow" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-xl font-semibold text-cream">CrayonsPass</span>
            <span className="block text-[11px] uppercase tracking-[0.18em] text-gold-300/90">Crayons Christian School</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3.5 py-2 text-sm font-semibold text-cream/85 transition hover:bg-white/10 hover:text-cream">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/find" className="hidden whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-cream/80 hover:text-cream lg:inline-block">
            {t.nav.find}
          </Link>
          <LanguageToggle className={`hidden sm:inline-flex ${toggleClass}`} />
          <Link href={`/tickets/${featured.slug}`} className="btn btn-gold whitespace-nowrap !px-4 !py-2.5 !text-sm">
            🎟️ {t.nav.getTickets}
          </Link>
        </div>
      </div>
      <nav className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 pb-2 md:hidden" aria-label="Main mobile">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold text-cream/85 hover:bg-white/10">
            {n.label}
          </Link>
        ))}
        <Link href="/find" className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold text-cream/85 hover:bg-white/10">
          {t.nav.find}
        </Link>
        <LanguageToggle className={`sm:hidden ${toggleClass}`} />
      </nav>
    </header>
  );
}
