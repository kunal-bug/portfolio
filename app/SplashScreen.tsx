"use client";

import { useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  return (
    <div className="splash-screen" role="dialog" aria-label="Intro animation">
      <video
        className="splash-video"
        src="/splash-screen.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={() => setVisible(false)}
        onError={() => setVisible(false)}
        aria-label="Ladybug charging intro"
      />
    </div>
  );
}
