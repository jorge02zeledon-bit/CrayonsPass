import type { Metadata } from "next";
import { events } from "@/config/events";
import EventCard from "@/components/EventCard";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-4xl text-cream sm:text-5xl">Upcoming events</h1>
      <p className="mt-2 max-w-2xl text-cream/80">Every Crayons Christian School event with tickets on CrayonsPass. More events will appear here as they are announced.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {events.map((e) => <EventCard key={e.slug} event={e} />)}
      </div>
    </div>
  );
}
