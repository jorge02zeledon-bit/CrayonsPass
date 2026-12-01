import type { Metadata } from "next";
import { events, localizeEvent } from "@/config/events";
import EventCard from "@/components/EventCard";
import { getDict } from "@/i18n/server";

export const metadata: Metadata = { title: "Events" };

export default async function EventsPage() {
  const { locale, t } = await getDict();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">{t.events.title}</h1>
      <p className="mt-2 max-w-2xl text-cream/80">{t.events.lead}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {events.map((e) => <EventCard key={e.slug} event={localizeEvent(e, locale)} t={t} />)}
      </div>
    </div>
  );
}
