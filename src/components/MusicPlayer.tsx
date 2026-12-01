"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { carols, customTracks } from "@/config/music";
import { useDict, useLocale } from "@/i18n/client";

const PREF_KEY = "cp_music";
const VOLUME = 0.22;

/** Floating carol player. Public-domain carols synthesised as a music box, or the school's own MP3s. */
export default function MusicPlayer() {
  const t = useDict().music;
  const locale = useLocale();
  const [playing, setPlaying] = useState(false);
  const [title, setTitle] = useState<string>("");
  const [wantsMusic, setWantsMusic] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number>(0);
  const songRef = useRef<number>(-1);
  const playRef = useRef<(ctx: AudioContext, index: number) => void>(() => {});

  const stop = useCallback(() => {
    window.clearTimeout(timerRef.current);
    if (ctxRef.current) { ctxRef.current.close().catch(() => {}); ctxRef.current = null; }
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    setPlaying(false);
    setTitle("");
  }, []);

  const playCarol = useCallback((ctx: AudioContext, index: number) => {
    const carol = carols[index % carols.length];
    setTitle(locale === "es" ? carol.titleEs : carol.title);
    const beat = 60 / carol.bpm;
    const master = ctx.createGain();
    master.gain.value = VOLUME;
    const delay = ctx.createDelay(1);
    delay.delayTime.value = beat * 0.75;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.28;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    master.connect(ctx.destination);
    master.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(ctx.destination);

    let when = ctx.currentTime + 0.1;
    for (const [midi, beats] of carol.notes) {
      const dur = beats * beat;
      if (midi > 0) {
        const freq = 440 * Math.pow(2, (midi + 12 - 69) / 12);
        for (const [mult, gainMul, type] of [[1, 1, "sine"], [2, 0.35, "sine"], [3, 0.12, "triangle"]] as const) {
          const osc = ctx.createOscillator();
          osc.type = type;
          osc.frequency.value = freq * mult;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, when);
          g.gain.exponentialRampToValueAtTime(gainMul, when + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, when + Math.min(1.6, dur + 0.9));
          osc.connect(g);
          g.connect(master);
          osc.start(when);
          osc.stop(when + Math.min(1.7, dur + 1));
        }
      }
      when += dur;
    }
    const total = (when - ctx.currentTime + 1.5) * 1000;
    timerRef.current = window.setTimeout(() => {
      if (ctxRef.current === ctx) {
        songRef.current = (index + 1) % carols.length;
        playRef.current(ctx, songRef.current);
      }
    }, total);
  }, [locale]);

  useEffect(() => {
    playRef.current = playCarol;
  }, [playCarol]);

  const start = useCallback(async () => {
    try {
      if (songRef.current < 0) songRef.current = Math.floor(Math.random() * carols.length);
      if (customTracks.length > 0) {
        const a = new Audio();
        a.preload = "auto";
        let i = Math.floor(Math.random() * customTracks.length);
        const load = () => {
          const tr = customTracks[i];
          a.src = tr.src;
          setTitle(locale === "es" && tr.titleEs ? tr.titleEs : tr.title);
          a.play().catch(() => {});
        };
        a.volume = 0.45;
        a.onended = () => { i = (i + 1) % customTracks.length; load(); };
        audioRef.current = a;
        load();
      } else {
        const ctx = new AudioContext();
        if (ctx.state === "suspended") await ctx.resume();
        ctxRef.current = ctx;
        playCarol(ctx, songRef.current);
      }
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  }, [playCarol, locale]);

  function toggle() {
    if (playing) {
      stop();
      try { localStorage.setItem(PREF_KEY, "off"); } catch {}
      setWantsMusic(false);
    } else {
      start();
      try { localStorage.setItem(PREF_KEY, "on"); } catch {}
      setWantsMusic(true);
    }
  }

  // Remember the preference; browsers require a tap before sound, so we only pulse the button.
  useEffect(() => {
    let pref: string | null = null;
    try { pref = localStorage.getItem(PREF_KEY); } catch {}
    if (pref === "on") queueMicrotask(() => setWantsMusic(true));
    return stop;
  }, [stop]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? t.pause : t.play}
      title={playing ? `${t.nowPlaying}: ${title}` : t.play}
      className={`no-print fixed bottom-4 right-4 z-30 flex max-w-[70vw] items-center gap-2 rounded-full border border-gold-300/40 bg-pine-950/85 px-4 py-2.5 text-sm font-bold text-cream shadow-lg backdrop-blur transition hover:bg-pine-900 ${!playing && wantsMusic ? "animate-pulse" : ""}`}
    >
      <span aria-hidden="true" className="text-lg">{playing ? "🔔" : "🎵"}</span>
      <span className="truncate">{playing ? title : t.play}</span>
      {playing && <span aria-hidden="true" className="ml-1 text-cream/60">⏸</span>}
    </button>
  );
}
