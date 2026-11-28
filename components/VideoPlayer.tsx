"use client";

import { useRef, useState } from "react";

/** A poster until asked for, then native controls (people already know how to use them). */
export function VideoPlayer({
  src,
  poster,
  label,
  length,
  cta = "Play the film",
  wide,
  centered,
}: {
  src: string;
  poster: string;
  label: string;
  length: string;
  cta?: string;
  wide?: boolean;
  /** Big round play button in the middle of the poster. */
  centered?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <div className={`film-frame${wide ? " is-wide" : ""}${centered ? " is-centered" : ""}`}>
      <video
        ref={video}
        className="film-video"
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        onEnded={() => setStarted(false)}
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
      </video>
      {!started && (
        <button
          type="button"
          className="film-play"
          data-magnetic
          data-cursor="Play"
          onClick={() => {
            setStarted(true);
            void video.current?.play();
          }}
        >
          <span className="film-play-icon" aria-hidden="true"></span>
          <span>{cta}</span>
          <span className="film-play-len">{length}</span>
        </button>
      )}
    </div>
  );
}
