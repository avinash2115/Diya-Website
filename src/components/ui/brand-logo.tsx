import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

const frame = {
  sm: "h-10",
  md: "h-11 sm:h-12 xl:h-14",
  lg: "h-12 sm:h-14",
} as const;

export function BrandLogo({
  className,
  priority = false,
  size = "md",
  onDark = false,
}: {
  className?: string;
  priority?: boolean;
  size?: keyof typeof frame;
  onDark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "relative flex shrink-0 items-center gap-2.5 overflow-hidden",
        frame[size],
        className,
      )}
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src={onDark ? siteConfig.logoOnDark : siteConfig.logo}
        alt={`${siteConfig.name} logo`}
        width={56}
        height={56}
        priority={priority}
        className="h-full w-auto object-contain"
      />
      <span
        className={cn(
          "truncate text-base font-bold tracking-tight sm:text-lg",
          onDark ? "text-white" : "text-[#10145f]",
        )}
      >
        {siteConfig.name}
      </span>
    </Link>
  );
}
