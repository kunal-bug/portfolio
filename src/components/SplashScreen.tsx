"use client";

import { useEffect, useRef, useState } from "react";

const SPLASH_STORAGE_KEY = "portfolio-intro-seen-at";
const SPLASH_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours

export default function SplashScreen() {
  const playbackRecorded = useRef(false);
  const [visible, setVisible] = useState<boolean | null>(null);
  const [showTitle, setShowTitle] = useState(false);
  const [imageSource, setImageSource] = useState<string | null>(null);

  useEffect(() => {
    const seenAt = Number(window.localStorage.getItem(SPLASH_STORAGE_KEY));

    if (SPLASH_COOLDOWN_MS > 0 && seenAt && Date.now() - seenAt < SPLASH_COOLDOWN_MS) {
      setVisible(false);
      return;
    }

    setImageSource(
      window.matchMedia("(orientation: portrait)").matches
        ? "/splash-screen-9-16.webp"
        : "/splash-screen-16-9.webp",
    );
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const titleTimer = window.setTimeout(() => setShowTitle(true), 6300);
    const dismissTimer = window.setTimeout(() => setVisible(false), 8000);

    return () => {
      window.clearTimeout(titleTimer);
      window.clearTimeout(dismissTimer);
    };
  }, [visible]);

  const recordPlayback = () => {
    if (playbackRecorded.current) {
      return;
    }

    window.localStorage.setItem(SPLASH_STORAGE_KEY, String(Date.now()));
    playbackRecorded.current = true;
  };

  const dismissSplash = () => {
    setVisible(false);
  };

  if (!visible || !imageSource) {
    return null;
  }

  return (
    <>
      <style>{`
        .splash-title {
          position: absolute;
          z-index: 2;
          right: var(--page-padding);
          top: 50%;
          transform: translateY(-50%);
          max-width: calc(100vw - var(--page-padding) - var(--page-padding));
          color: #fff4cf;
          font-family: "Anton", Impact, sans-serif;
          font-size: clamp(3.25rem, 12vw, 12rem);
          font-style: normal;
          font-weight: 400;
          line-height: 0.84;
          letter-spacing: 0.02em;
          white-space: nowrap;
          text-align: right;
          text-shadow: 0 0.06em 0.12em rgba(0, 0, 0, 0.42);
          animation: splash-title-slam 500ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
          pointer-events: none;
        }

        .splash-title-dot {
          display: inline-block;
          margin-inline: 0.08em;
        }

        @keyframes splash-title-slam {
          0% { opacity: 0; filter: blur(14px); scale: 2.5; }
          55% { opacity: 1; filter: blur(1px); scale: 0.82; }
          100% { opacity: 1; filter: blur(0); scale: 1; }
        }

        @media (orientation: portrait) {
          .splash-title {
            left: 50%;
            right: auto;
            top: 75%;
            width: max-content;
            max-width: calc(100vw - var(--space-8));
            transform: translate(-50%, -50%);
            font-size: clamp(3.25rem, 17vw, 7.5rem);
            text-align: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .splash-title {
            animation: splash-title-fade 180ms ease-out both;
          }
        }

        @keyframes splash-title-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      <div
        className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-black"
        role="dialog"
        aria-label="Intro animation"
      >
        <img
          className="h-full w-full object-cover"
          src={imageSource}
          onLoad={recordPlayback}
          onError={dismissSplash}
          aria-label="Ladybug charging intro"
        />

        {showTitle && (
          <div className="splash-title" aria-label="BUG.KUNAL">
            BUG<span className="splash-title-dot">.</span>KUNAL
          </div>
        )}
      </div>
    </>
  );
}
