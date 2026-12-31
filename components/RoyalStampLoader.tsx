"use client";

import Image from "next/image";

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

export default function RoyalStampLoader({
  label = "Diya Softac",
  size = "md",
  fullScreen = false,
}: RoyalStampLoaderProps) {
  const dims = sizeMap[size];

  const content = (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center justify-center px-6">
      <div className={`royal-stamp ${dims.seal}`}>
        <span className="royal-stamp__glow" aria-hidden="true" />
        <span className="royal-stamp__plate" aria-hidden="true" />
        <span className="royal-stamp__rim" aria-hidden="true" />
        <span className="royal-stamp__crest" aria-hidden="true" />
        <div className="royal-stamp__coin">
          <Image
            src="/diya-logo.png"
            alt=""
            width={dims.logo}
            height={dims.logo}
            priority
            className="royal-stamp__logo"
          />
        </div>
      </div>

      <div className="mt-7 w-full text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8a6a2a]">
          Established Excellence
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-wide text-[#10145f]">
          {label}
        </h2>
        <div className="mx-auto mt-4 h-px w-14 bg-gradient-to-r from-transparent via-[#c9a65a] to-transparent" />
        <div className="mt-4 flex items-center justify-center gap-1.5">
          <span className="royal-stamp__dot" />
          <span className="royal-stamp__dot royal-stamp__dot--delay-1" />
          <span className="royal-stamp__dot royal-stamp__dot--delay-2" />
        </div>
      </div>
    </div>
  );

  if (!fullScreen) {
    return content;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#f7f5ef]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(246,169,26,0.16),transparent_34rem),radial-gradient(circle_at_80%_85%,rgba(11,103,167,0.12),transparent_30rem),linear-gradient(180deg,#fffdf8_0%,#f4f1ea_48%,#eef2f8_100%)]" />
      <div className="relative">{content}</div>
    </div>
  );
}
