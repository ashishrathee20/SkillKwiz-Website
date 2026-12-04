"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

type VideoPlayerProps = {
  src: string;
  poster: string;
  title: string;
  /** Start playing as soon as the player mounts (used inside the video popup). */
  autoPlay?: boolean;
};

/**
 * Shows the real video thumbnail (poster) with a large play button.
 * After the first click the native controls take over.
 */
export default function VideoPlayer({ src, poster, title, autoPlay = false }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (autoPlay) void play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay]);

  const play = async () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    try {
      await video.play();
    } catch {
      // Autoplay policies can block play(); the native controls are shown so the user can retry.
    }
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-slate-900 shadow-xl">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        poster={poster}
        preload="metadata"
        playsInline
        controls={started}
        onPlay={() => setStarted(true)}
        onError={() => setFailed(true)}
        aria-label={title}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!started && !failed && (
        <button
          type="button"
          onClick={play}
          className="group absolute inset-0 flex items-center justify-center bg-black/10 transition hover:bg-black/20"
          aria-label={`Play video: ${title}`}
        >
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white shadow-2xl transition-transform group-hover:scale-110 md:h-24 md:w-24">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand/40" aria-hidden="true" />
            <Play className="relative ml-1 h-9 w-9 fill-white md:h-10 md:w-10" />
          </span>
        </button>
      )}

      {failed && (
        <p className="absolute inset-x-0 bottom-0 bg-black/70 p-3 text-center text-sm text-white">
          Sorry, this video could not be loaded.
        </p>
      )}
    </div>
  );
}
