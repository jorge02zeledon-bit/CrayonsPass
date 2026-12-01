import Link from "next/link";
import { getDict } from "@/i18n/server";

export default async function NotFound() {
  const { t } = await getDict();
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <div className="text-6xl" aria-hidden="true">🎄</div>
      <h1 className="mt-4 font-display text-4xl text-cream">{t.notFound.title}</h1>
      <p className="mt-2 text-cream/80">{t.notFound.text}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="btn btn-primary">{t.common.home}</Link>
        <Link href="/find" className="btn btn-outline">{t.nav.find}</Link>
      </div>
    </div>
  );
}
