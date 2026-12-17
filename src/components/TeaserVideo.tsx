"use client";

import { useRef, useState } from "react";

export default function TeaserVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    const next = !muted;
    // Start over when sound is turned on so the music lines up with the walkthrough
    if (!next) video.currentTime = 0;
    video.muted = next;
    setMuted(next);
    void video.play();
  };

  return (
    <div className="relative overflow-hidden rounded-lg bg-[#0b1030]">
      <video ref={ref} className="block aspect-video w-full" src={src} poster={poster} autoPlay muted loop playsInline aria-label={label} />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-3 right-3 rounded-full bg-black/60 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:bg-black/80"
      >
        {muted ? "Sound on" : "Sound off"}
      </button>
    </div>
  );
}
