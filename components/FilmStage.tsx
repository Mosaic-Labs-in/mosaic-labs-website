"use client";

import { useEffect, useRef, useState } from "react";
import { drawFilm, FILM_DURATION, type Fonts } from "@/lib/film";

declare global {
  interface Window {
    __film?: { ready: Promise<void>; frame: (t: number) => string; duration: number };
  }
}

function readFonts(): Fonts {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  return { display: v("--font-display", "serif"), sans: v("--font-sans", "sans-serif"), mono: v("--font-mono", "monospace") };
}

/** Live, code-drawn version of the story film. ?render exposes a frame grabber for scripts/render-film.mjs. */
export function FilmStage() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(true);
  const state = useRef({ t: 0, last: 0 });

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const render = new URLSearchParams(location.search).has("render");
    const fonts = readFonts();
    const S = render ? 1080 : Math.round(Math.min(canvas.parentElement!.clientWidth, 1080) * Math.min(devicePixelRatio, 2));
    canvas.width = canvas.height = S;
    // Canvas text does not trigger font loading by itself, so ask for every face the film uses.
    const faces = [`500 40px ${fonts.display}`, `600 40px ${fonts.display}`, `400 40px ${fonts.sans}`, `600 40px ${fonts.sans}`, `500 40px ${fonts.mono}`, `400 40px ${fonts.mono}`];
    // allSettled: a fallback face (local Times/Arial) may be missing on headless machines.
    const ready = Promise.allSettled(faces.map((f) => document.fonts.load(f))).then(() => document.fonts.ready).then(() => undefined);

    if (render) {
      window.__film = {
        ready,
        duration: FILM_DURATION,
        frame: (t) => {
          drawFilm(ctx, t, S, fonts);
          return canvas.toDataURL("image/jpeg", 0.92);
        },
      };
      return;
    }

    let raf = 0;
    const loop = (now: number) => {
      const s = state.current;
      if (s.last) s.t = (s.t + (now - s.last) / 1000) % FILM_DURATION;
      s.last = now;
      drawFilm(ctx, s.t, S, fonts);
      raf = requestAnimationFrame(loop);
    };
    if (playing) ready.then(() => (raf = requestAnimationFrame(loop)));
    else drawFilm(ctx, state.current.t, S, fonts);
    return () => {
      cancelAnimationFrame(raf);
      state.current.last = 0;
    };
  }, [playing]);

  return (
    <div className="film-stage">
      <canvas ref={ref} className="film-canvas" aria-label="The Mosaic Labs story, drawn live in code" data-cursor={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)} />
      <p className="film-stage-note">
        This is the film running as code, frame by frame, in your browser. Click to {playing ? "pause" : "play"}.
      </p>
    </div>
  );
}
