import type { Metadata, Viewport } from "next";
import "./globals.css";
import Snowfall from "@/components/Snowfall";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MusicPlayer from "@/components/MusicPlayer";
import { site } from "@/config/site";
import { getLocale } from "@/i18n/server";
import { LocaleProvider } from "@/i18n/client";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.school} Events`,
    template: `%s · ${site.name}`,
  },
  description: `Tickets for ${site.school} events, starting with the Christmas Play on December 4, 2026 at 7:15 PM. Students attend free; guests $10.`,
  openGraph: {
    title: `${site.name} · ${site.school} Events`,
    description: `Get your tickets for the Christmas Play. Students free, guests $10.`,
    siteName: site.name,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b3324",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- app router root layout applies to every page */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <LocaleProvider locale={locale}>
          <Snowfall />
          <div className="relative z-10 flex min-h-dvh flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <MusicPlayer />
        </LocaleProvider>
      </body>
    </html>
  );
}
