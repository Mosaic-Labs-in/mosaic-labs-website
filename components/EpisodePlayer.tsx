"use client";

import { useEffect, useRef, useState } from "react";

const EPISODES = [
  {
    id: "last-local",
    title: "The Last Local",
    lang: "en",
    sub: "Mumbai thriller · English · 3 voices",
    listen: ["Two distinct voices, plus a ghost-processed last line", "Train, rain and heartbeat ducked under the dialogue"],
  },
  {
    id: "haveli",
    title: "हवेली की चाबी",
    lang: "hi",
    sub: "Hindi mystery drama · 4 voices",
    listen: ["Natural Hindi dialogue across three generations", "A whisper processed to sound behind a wall"],
  },
  {
    id: "badle-ki-dulhan",
    title: "बदले की दुल्हन",
    lang: "hi",
    sub: "Hindi romance micro-drama · 4 voices",
    listen: ["A hook, two reveals and a cliffhanger", "Drama hits on every twist, score under rain"],
  },
  {
    id: "sleepy-moon",
    title: "Chandni and the Sleepy Moon",
    lang: "en",
    sub: "Bedtime story for kids · English · 3 voices",
    listen: ["A warm storyteller, a child and a gentle Moon", "Crickets and a music box for calm listening"],
  },
] as const;

/** Four finished episodes, each playable as the full mix or as voices only, so the sound design can be heard. */
export function EpisodePlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  // Where to resume after the source changes: same time for a mix switch, the start for a new episode.
  const resume = useRef<{ t: number; play: boolean } | null>(null);
  const [cur, setCur] = useState(0);
  const [dry, setDry] = useState(false);
  const ep = EPISODES[cur];

  // preload="none" loads nothing on a source change, so keep playing explicitly; the time is set on loadedmetadata.
  useEffect(() => {
    if (resume.current?.play) void audio.current?.play();
  }, [cur, dry]);

  const change = (next: { cur?: number; dry?: boolean }) => {
    const a = audio.current;
    if (a && a.currentSrc) resume.current = { t: next.cur === undefined ? a.currentTime : 0, play: !a.paused };
    if (next.cur !== undefined) setCur(next.cur);
    if (next.dry !== undefined) setDry(next.dry);
  };

  return (
    <div className="episodes">
      <div className="episode-tabs" role="group" aria-label="Episodes">
        {EPISODES.map((e, i) => (
          <button key={e.id} type="button" className="episode-tab" aria-pressed={i === cur} onClick={() => i !== cur && change({ cur: i })}>
            <span className="episode-tab-title" lang={e.lang}>
              {e.title}
            </span>
            <span className="episode-tab-sub">{e.sub}</span>
          </button>
        ))}
      </div>

      <div className="episode-now">
        <p className="episode-title" lang={ep.lang}>
          {ep.title}
        </p>
        <ul className="ticks episode-listen">
          {ep.listen.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <audio
          ref={audio}
          className="episode-audio"
          controls
          preload="none"
          src={`/products/audio-stories/${ep.id}${dry ? "-voice" : ""}.mp3`}
          aria-label={`${ep.title}, ${dry ? "voices only" : "full mix"}`}
          onLoadedMetadata={(e) => {
            const r = resume.current;
            resume.current = null;
            if (!r) return;
            e.currentTarget.currentTime = Math.min(r.t, e.currentTarget.duration - 0.2);
            if (r.play) void e.currentTarget.play();
          }}
        />
        <div className="mix" role="group" aria-label="Mix">
          <button type="button" aria-pressed={!dry} onClick={() => dry && change({ dry: false })}>
            Full mix
          </button>
          <button type="button" aria-pressed={dry} onClick={() => !dry && change({ dry: true })}>
            Voices only
          </button>
        </div>
        <p className="episode-note">Switch to voices only to hear what the sound design adds.</p>
      </div>
    </div>
  );
}
