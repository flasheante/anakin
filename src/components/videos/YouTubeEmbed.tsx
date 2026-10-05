"use client";

import { useState } from "react";

/**
 * Click-to-load YouTube player. Only the thumbnail is fetched until the
 * visitor asks for the video; then the privacy-enhanced player takes its place.
 */
export function YouTubeEmbed({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [loaded, setLoaded] = useState(false);

  if (!loaded) {
    return (
      <div className="photocopy relative aspect-video border border-paper bg-ink">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <button type="button" onClick={() => setLoaded(true)} className="retro-btn" aria-label={`Reproducir ${title}`}>
            [ ▶ REPRODUCIR ]
          </button>
        </div>
      </div>
    );
  }

  return (
    <iframe
      title={title}
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      className="block aspect-video w-full border border-paper bg-ink"
    />
  );
}
