"use client";

import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type RoyalStampLoaderProps = {
  label?: string;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
};

const sizeMap = {
  sm: { seal: "h-28 w-28", logo: 48 },
  md: { seal: "h-40 w-40", logo: 72 },
  lg: { seal: "h-44 w-44", logo: 80 },
} as const;

export function RoyalStampLoader({
  label = siteConfig.name,
  size = "md",
  fullScreen = false,
}: RoyalStampLoaderProps) {
  const dims = sizeMap[size];

  const content = (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center justify-center px-6">
      <div className={cn("royal-stamp", dims.seal)}>
        <span className="royal-stamp__glow" aria-hidden="true" />
        <span className="royal-stamp__plate" aria-hidden="true" />
        <span className="royal-stamp__rim" aria-hidden="true" />
        <span className="royal-stamp__crest" aria-hidden="true" />
        <div className="royal-stamp__coin">
          <Image
            src={siteConfig.mark}
            alt=""
            width={dims.logo}
            height={dims.logo}
            priority
            unoptimized
            className="royal-stamp__logo"
          />
        </div>
      </div>

      <div className="mt-7 w-full text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brand-deep">
          Build · Launch · Support
        </p>
        <h2 className="mt-2 font-display text-xl font-semibold tracking-wide text-ink">
          {label}
        </h2>
        <div className="mx-auto mt-4 h-px w-14 bg-gradient-to-r from-transparent via-brand to-transparent" />
        <div className="mt-4 flex items-center justify-center gap-1.5">
          <span className="royal-stamp__dot" />
          <span className="royal-stamp__dot royal-stamp__dot--delay-1" />
          <span className="royal-stamp__dot royal-stamp__dot--delay-2" />
        </div>
      </div>
    </div>
  );

  if (!fullScreen) return content;

  return (
    <div className="royal-stamp-screen fixed inset-0 z-[100] flex items-center justify-center overflow-hidden">
      <div className="royal-stamp-screen__glow pointer-events-none absolute inset-0" />
      <div className="relative">{content}</div>
    </div>
  );
}
