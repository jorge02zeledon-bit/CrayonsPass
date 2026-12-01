"use client";

import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import OrderCheckin, { type ClientOrder } from "./OrderCheckin";

export default function QrScanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"starting" | "scanning" | "paused" | "error">("starting");
  const [message, setMessage] = useState<string>("Point the camera at a ticket QR code.");
  const [order, setOrder] = useState<ClientOrder | null>(null);
  const [manual, setManual] = useState("");
  const lastRef = useRef<{ text: string; at: number }>({ text: "", at: 0 });
  const lookingUp = useRef(false);

  async function lookup(text: string) {
    if (lookingUp.current) return;
    lookingUp.current = true;
    setMessage("Looking up ticket…");
    try {
      const res = await fetch(`/api/admin/order/${encodeURIComponent(text)}`, { cache: "no-store" });
      const data = (await res.json()) as { order?: ClientOrder; error?: string };
      if (!res.ok || !data.order) throw new Error(data.error || "Ticket not found.");
      if (!data.order.paid) throw new Error("This order was never paid.");
      setOrder(data.order);
      setStatus("paused");
      setMessage("Ticket found.");
      if (navigator.vibrate) navigator.vibrate(80);
    } catch (e) {
      setMessage(`❌ ${(e as Error).message}`);
    } finally {
      lookingUp.current = false;
    }
  }

  useEffect(() => {
    let stream: MediaStream | null = null;
    let raf = 0;
    let stopped = false;
    const video = videoRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;

    async function start() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
        video.srcObject = stream;
        await video.play();
        setStatus("scanning");
        tick();
      } catch {
        setStatus("error");
        setMessage("Camera unavailable. Allow camera access, or type the ticket code below.");
      }
    }

    function tick() {
      if (stopped) return;
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        const w = video.videoWidth, h = video.videoHeight;
        if (w && h) {
          canvas.width = w; canvas.height = h;
          ctx.drawImage(video, 0, 0, w, h);
          const img = ctx.getImageData(0, 0, w, h);
          const code = jsQR(img.data, w, h, { inversionAttempts: "dontInvert" });
          if (code?.data) {
            const now = Date.now();
            if (code.data !== lastRef.current.text || now - lastRef.current.at > 4000) {
              lastRef.current = { text: code.data, at: now };
              lookup(code.data);
            }
          }
        }
      }
      raf = requestAnimationFrame(tick);
    }

    start();
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
      <div>
        <div className="relative overflow-hidden rounded-2xl border-4 border-gold-300/40 bg-black">
          <video ref={videoRef} className="block aspect-[3/4] w-full object-cover md:aspect-square" muted playsInline />
          <canvas ref={canvasRef} className="hidden" />
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div className={`h-56 w-56 rounded-2xl border-4 ${status === "scanning" ? "border-gold-300 animate-pulse" : "border-white/40"}`} />
          </div>
          {status === "paused" && (
            <div className="absolute inset-0 grid place-items-center bg-pine-950/70">
              <button type="button" onClick={() => { setOrder(null); setStatus("scanning"); setMessage("Point the camera at a ticket QR code."); }} className="btn btn-gold">Scan next ticket</button>
            </div>
          )}
        </div>
        <p className="mt-2 text-sm text-cream/85" aria-live="polite">{message}</p>
        <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (manual.trim()) lookup(manual.trim()); }}>
          <input value={manual} onChange={(e) => setManual(e.target.value)} className="input" placeholder="Or paste ticket link / id" />
          <button className="btn btn-ink !py-2.5">Find</button>
        </form>
      </div>
      <div>
        {order ? (
          <OrderCheckin order={order} onUpdate={setOrder} />
        ) : (
          <div className="card-dark p-5 text-sm text-cream/80">
            <p className="font-display text-lg text-gold-300">How to check in</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5">
              <li>Ask the family to open their ticket page or wallet pass.</li>
              <li>Hold the QR code inside the frame.</li>
              <li>Tap <strong>Check in everyone</strong>, or mark names one by one if someone is missing.</li>
              <li>Tap <strong>Scan next ticket</strong>.</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
