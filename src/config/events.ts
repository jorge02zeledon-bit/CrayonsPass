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
  /** When students and families should arrive */
  arrivalLabel: string;
  /** When actors and performers must arrive */
  performersLabel: string;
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
  /** Spanish copy. Fields left out fall back to English. */
  es?: Partial<Pick<SchoolEvent, "name" | "shortName" | "tagline" | "description" | "dateLabel" | "arrivalNote" | "studentExemption" | "highlights" | "venue">>;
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
    startsAt: "2026-12-04T19:15:00-05:00",
    endsAt: "2026-12-04T20:45:00-05:00",
    timeZone: "America/New_York",
    dateLabel: "Friday, December 4, 2026",
    timeLabel: "7:15 PM",
    arrivalLabel: "6:45 PM",
    performersLabel: "6:00 PM",
    arrivalNote:
      "Doors open for actors and performers at 6:00 PM so they can get into costume and line up with their class. Students and families should arrive by 6:45 PM.",
    venue: "Cooper City Church of God",
    venueAddress: process.env.NEXT_PUBLIC_VENUE_ADDRESS || "9191 Stirling Road, Cooper City, FL 33328",
    priceCents: 1000,
    currency: "usd",
    studentExemption:
      "Students of Crayons Christian School attend free. Only parents, family members and other guests pay the $10 ticket fee.",
    featured: true,
    statementDescriptor: "CRAYONS XMAS PLAY",
    highlights: [
      { icon: "📍", title: "Cooper City Church of God", text: "9191 Stirling Road, Cooper City, FL 33328." },
      { icon: "⭐", title: "Doors open for actors at 6:00 PM", text: "Actors and performers check in with their teachers. Families arrive by 6:45 PM." },
      { icon: "🎄", title: "Showtime 7:15 PM", text: "Please be seated by 7:15 PM, when the show begins." },
      { icon: "🎟️", title: "$10 per guest", text: "Crayons students are free. Your QR ticket works on your phone and in Apple Wallet." },
    ],
    es: {
      name: "La Obra de Navidad 2026",
      shortName: "Obra de Navidad",
      tagline: "Una noche de villancicos, disfraces y alegría navideña",
      description: [
        "Acompáñanos a la Obra de Navidad de Crayons Christian School, donde nuestros estudiantes suben al escenario para compartir la maravilla de la historia de la Navidad con canciones, escrituras y algunas sorpresas.",
        "Cada clase ha ensayado durante semanas. Llega temprano, toma asiento y disfruta de una noche que celebra a nuestros niños y el verdadero significado de la temporada.",
      ],
      dateLabel: "Viernes, 4 de diciembre de 2026",
      arrivalNote: "Las puertas abren para los actores y artistas a las 6:00 PM para ponerse su vestuario y formarse con su clase. Los estudiantes y las familias deben llegar a las 6:45 PM.",
      studentExemption: "Los estudiantes de Crayons Christian School entran gratis. Solo los padres, familiares y otros invitados pagan la cuota de $10 por boleto.",
      highlights: [
        { icon: "📍", title: "Cooper City Church of God", text: "9191 Stirling Road, Cooper City, FL 33328." },
        { icon: "⭐", title: "Puertas para actores a las 6:00 PM", text: "Los actores y artistas se registran con sus maestras. Las familias llegan a las 6:45 PM." },
        { icon: "🎄", title: "Función a las 7:15 PM", text: "Favor de estar sentados a las 7:15 PM, cuando comienza la función." },
        { icon: "🎟️", title: "$10 por invitado", text: "Los estudiantes de Crayons entran gratis. Tu boleto QR funciona en tu teléfono y en Apple Wallet." },
      ],
    },
  },
];

/** Returns the event with Spanish copy applied when locale is "es". */
export function localizeEvent(event: SchoolEvent, locale: string): SchoolEvent {
  if (locale !== "es" || !event.es) return event;
  return { ...event, ...event.es };
}

export function getEvent(slug: string): SchoolEvent | undefined {
  return events.find((e) => e.slug === slug);
}

export function getFeaturedEvent(): SchoolEvent {
  return events.find((e) => e.featured) ?? events[0];
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: cents % 100 === 0 ? 0 : 2 }).format(cents / 100);
}
