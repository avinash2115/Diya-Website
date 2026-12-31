"use client";

import { useEffect, useState } from "react";
import { RoyalStampLoader } from "@/components/ui/royal-stamp-loader";

const INITIAL_MS = 5000;

export function AppSplash() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), INITIAL_MS);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      setFading(false);
    }, INITIAL_MS + 400);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] transition-opacity duration-500 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-live="polite"
      aria-busy="true"
    >
      <RoyalStampLoader fullScreen size="lg" />
    </div>
  );
}
