import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { Holly, Gift } from "@/components/Ornaments";
import { getDict } from "@/i18n/server";
import { fmt } from "@/i18n/dictionaries";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const { t: dict } = await getDict();
  const t = dict.about;
  const v = { school: site.school };
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Holly className="h-12 w-20" />
      <h1 className="mt-2 font-display text-4xl text-cream sm:text-5xl">{fmt(t.title, v)}</h1>
      <div className="card mt-8 space-y-4 p-6 text-ink sm:p-8">
        <p>{fmt(t.p1, v)}</p>
        <p>{t.p2}</p>
        <h2 className="font-display text-2xl text-pine-900">{t.eventsTitle}</h2>
        <p>
          {t.p3a} <Link href="/events" className="font-bold text-cranberry-600 underline">{t.p3link}</Link> {t.p3b}
        </p>
        <h2 className="font-display text-2xl text-pine-900">{t.moneyTitle}</h2>
        <p>{t.p4}</p>
        <div className="flex items-center gap-3 pt-2"><Gift className="h-9 w-9" /><Gift className="h-9 w-9" color="#1f7a48" /><Gift className="h-9 w-9" color="#e8b84a" /></div>
      </div>
    </div>
  );
}
