"use client";

import { useSyncExternalStore } from "react";
import { useDict } from "@/i18n/client";

type Platform = "ios" | "android" | "other";
const noop = () => () => {};
function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
}

export default function WalletButtons({ id, apple, google }: { id: string; apple: boolean; google: boolean }) {
  const platform = useSyncExternalStore(noop, detectPlatform, () => "other" as Platform);
  const t = useDict().ticket;

  const showApple = apple && platform !== "android";
  const showGoogle = google && platform !== "ios";

  return (
    <div className="card no-print p-5">
      <h2 className="font-display text-xl text-pine-900">{t.saveTitle}</h2>
      <p className="mt-1 text-sm text-ink-soft">{t.saveLead}</p>
      <div className="mt-4 flex flex-col gap-2">
        {showApple && (
          <a href={`/t/${id}/pass`} className="btn !bg-black !text-white hover:!bg-neutral-800">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.8 1.3 10.3.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.4-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.2zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.4-.6 3.1-1.5z"/></svg>
            {t.appleWallet}
          </a>
        )}
        {showGoogle && (
          <a href={`/t/${id}/google`} className="btn !bg-[#1a73e8] !text-white hover:!bg-[#1765cc]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
            {t.googleWallet}
          </a>
        )}
        {!showApple && platform === "ios" && (
          <p className="rounded-xl bg-cream-100 p-3 text-xs text-ink-soft">
            <strong>{t.appleTip}</strong> {t.appleTipText}
          </p>
        )}
        <a href={`/t/${id}/qr.png`} download={`crayonspass-ticket-${id.slice(-8)}.png`} className="btn btn-ink">{t.saveImage}</a>
        <a href={`/t/${id}/calendar.ics`} className="btn btn-ink">{t.calendar}</a>
        <button type="button" onClick={() => window.print()} className="btn btn-outline !border-pine-800/40 !text-pine-900">{t.print}</button>
      </div>
    </div>
  );
}
