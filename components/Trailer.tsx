"use client";

import { useRef, useState } from "react";

export default function Trailer() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  function playTrailer() {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    void video.play().catch(() => {
      // Keep native controls available if the browser interrupts playback.
      setPlaying(true);
    });
  }

  return (
    <div className="relative mt-10 aspect-video w-full overflow-hidden border border-[var(--line)] bg-black">
      <video
        ref={videoRef}
        src="videos/jupiter-2050-trailer-1208-v02.mp4"
        poster="images/jupiter-2050-trailer-poster-v2.png"
        aria-label="AI FILMMATES · JUPITER 2050 — Official Trailer"
        className="h-full w-full object-contain"
        controls={playing}
        playsInline
        preload="none"
      />
      {!playing && (
        <button
          type="button"
          onClick={playTrailer}
          aria-label="Play AI FILMMATES · JUPITER 2050 trailer"
          className="group absolute inset-0 block h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[var(--amber)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="images/jupiter-2050-trailer-poster-v2.png"
            alt="Jupiter’s horizon — AI FILMMATES · JUPITER 2050 trailer cover"
            className="h-full w-full object-contain"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--amber)] bg-black/60 text-[var(--amber)] transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="currentColor">
                <path d="M9 5v18l15-9z" />
              </svg>
            </span>
          </span>
          <span className="absolute bottom-4 right-4 rounded bg-black/70 px-3 py-2 font-mono text-xs tracking-widest text-[var(--fg)]">PLAY TRAILER</span>
        </button>
      )}
    </div>
  );
}
