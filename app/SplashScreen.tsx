"use client";

import { useEffect, useRef, useState } from "react";

const SPLASH_STORAGE_KEY = "portfolio-intro-seen-at";
const SPLASH_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

export default function SplashScreen() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playbackRecorded = useRef(false);
  const [visible, setVisible] = useState<boolean | null>(null);
  const [showTitle, setShowTitle] = useState(false);
  const [videoSource, setVideoSource] = useState<string | null>(null);

  useEffect(() => {
    const seenAt = Number(window.localStorage.getItem(SPLASH_STORAGE_KEY));

    if (SPLASH_COOLDOWN_MS > 0 && seenAt && Date.now() - seenAt < SPLASH_COOLDOWN_MS) {
      setVisible(false);
      return;
    }

    setVideoSource(
      window.matchMedia("(orientation: portrait)").matches
        ? "/splash-screen-9-16.mp4"
        : "/splash-screen-16-9.mp4",
    );
    setVisible(true);
  }, []);

  const recordPlayback = () => {
    if (playbackRecorded.current) {
      return;
    }

    window.localStorage.setItem(SPLASH_STORAGE_KEY, String(Date.now()));
    playbackRecorded.current = true;
  };

  const showEndTitle = () => {
    setShowTitle(true);
  };

  const dismissSplash = () => {
    setVisible(false);
  };

  const handleEnded = () => {
    showEndTitle();
    window.setTimeout(dismissSplash, 1000);
  };

  const handleTimeUpdate = () => {
    if ((videoRef.current?.currentTime ?? 0) >= 6.3) {
      setShowTitle(true);
    }
  };

  if (!visible || !videoSource) {
    return null;
  }

  return (
    <div className="splash-screen" role="dialog" aria-label="Intro animation">
      <video
        ref={videoRef}
        className="splash-video"
        autoPlay
        muted
        playsInline
        preload="auto"
        onPlaying={recordPlayback}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={dismissSplash}
        aria-label="Ladybug charging intro"
        src={videoSource}
      />

      {showTitle && (
        <div className="intro-title" aria-label="BUG.KUNAL">
          BUG<span className="intro-title-dot">.</span>KUNAL
        </div>
      )}

    </div>
  );
}
