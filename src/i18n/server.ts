import { cookies, headers } from "next/headers";
import { defaultLocale, dictionaries, isLocale, type Dict, type Locale } from "./dictionaries";

export const LOCALE_COOKIE = "lang";

/** Locale from the lang cookie, falling back to the browser's Accept-Language, then English. */
export async function getLocale(): Promise<Locale> {
  const c = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(c)) return c;
  const al = (await headers()).get("accept-language") ?? "";
  const first = al.split(",")[0]?.trim().toLowerCase() ?? "";
  if (first.startsWith("es")) return "es";
  return defaultLocale;
}

export async function getDict(): Promise<{ locale: Locale; t: Dict }> {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
