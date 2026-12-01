export type SchoolEvent = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string[];
  /** ISO 8601 with offset, local time of the venue */
  startsAt: string;
  endsAt: string;
  timeZone: string;
  dateLabel: string;
  timeLabel: string;
  arrivalLabel: string;
  arrivalNote: string;
  venue: string;
  venueAddress: string;
  /** Price per paid guest in cents */
  priceCents: number;
  currency: "usd";
  studentExemption: string;
  featured: boolean;
  /** Stripe statement descriptor suffix, max 22 chars */
  statementDescriptor: string;
  highlights: { icon: string; title: string; text: string }[];
};

export const events: SchoolEvent[] = [
  {
    slug: "christmas-play",
    name: "The Christmas Play 2026",
    shortName: "Christmas Play",
    tagline: "A night of carols, costumes and Christmas joy",
    description: [
      "Join us for the Crayons Christian School Christmas Play, where our students take the stage to share the wonder of the Christmas story through song, scripture and a few surprises.",
      "Every class has been rehearsing for weeks. Come early, grab a seat, and enjoy an evening that celebrates our children and the true meaning of the season.",
    ],
    startsAt: "2026-12-04T19:00:00-06:00",
    endsAt: "2026-12-04T20:30:00-06:00",
    timeZone: "America/Chicago",
    dateLabel: "Friday, December 4, 2026",
    timeLabel: "7:00 PM",
    arrivalLabel: "6:00 PM",
    arrivalNote:
      "All performing students must arrive by 6:00 PM to get into costume and line up with their class.",
    venue: "Crayons Christian School",
    venueAddress: process.env.NEXT_PUBLIC_SCHOOL_ADDRESS || "Crayons Christian School",
    priceCents: 1000,
    currency: "usd",
    studentExemption:
      "Students of Crayons Christian School attend free. Only parents, family members and other guests pay the $10 ticket fee.",
    featured: true,
    statementDescriptor: "CRAYONS XMAS PLAY",
    highlights: [
      { icon: "🎄", title: "Showtime 7:00 PM", text: "Doors open at 6:00 PM. Please be seated by 6:50 PM." },
      { icon: "⭐", title: "Students arrive by 6:00 PM", text: "Performers check in with their teachers before the show." },
      { icon: "🎟️", title: "$10 per guest", text: "Crayons students are free. Guests pay $10 each." },
      { icon: "📱", title: "Digital tickets", text: "Your QR ticket works on your phone and in Apple Wallet." },
    ],
  },
];

export function getEvent(slug: string): SchoolEvent | undefined {
  return events.find((e) => e.slug === slug);
}

export function getFeaturedEvent(): SchoolEvent {
  return events.find((e) => e.featured) ?? events[0];
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);
}
