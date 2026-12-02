import type { SchoolEvent } from "@/config/events";
import { site } from "@/config/site";

function ics(d: string): string {
  return new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

export function buildIcs(ev: SchoolEvent, ticketUrl: string, uid: string): string {
  const desc = `${ev.tagline}. ${ev.venue}, ${ev.venueAddress}. Doors open for actors and performers at ${ev.performersLabel}; families arrive by ${ev.arrivalLabel}. Your ticket: ${ticketUrl}`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${site.name}//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}@crayonspass.com`,
    `DTSTAMP:${ics(new Date().toISOString())}`,
    `DTSTART:${ics(ev.startsAt)}`,
    `DTEND:${ics(ev.endsAt)}`,
    `SUMMARY:${esc(ev.name)}`,
    `DESCRIPTION:${esc(desc)}`,
    `LOCATION:${esc(`${ev.venue}, ${ev.venueAddress}`)}`,
    `URL:${ticketUrl}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    `DESCRIPTION:${esc(`${ev.shortName} today. Arrive by ${ev.arrivalLabel}; performers by ${ev.performersLabel}.`)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
