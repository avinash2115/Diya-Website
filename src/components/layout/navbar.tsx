"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { cn } from "@/lib/utils";
import {
  primaryNav,
  serviceMegaGroups,
  solutionMegaGroups,
} from "@/data/navigation";
import { MegaMenu } from "@/components/layout/mega-menu";
import { MobileMenu } from "@/components/layout/mobile-menu";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMega, setOpenMega] = useState<"services" | "solutions" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const closeTimer = useRef<number | null>(null);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpenMega(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  function clearCloseTimer() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openMenu(next: "services" | "solutions" | null) {
    clearCloseTimer();
    setOpenMega(next);
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenMega(null), 180);
  }

  return (
    <header
      className={cn(
        "marketing-header fixed inset-x-0 top-0 z-40 transition-all duration-300",
        (scrolled || openMega) && "is-scrolled",
      )}
      onMouseEnter={clearCloseTimer}
      onMouseLeave={scheduleClose}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:h-[84px] sm:px-6 xl:gap-8 xl:px-8">
        <BrandLogo priority size="md" onDark className="min-w-0" />
        <nav
          className="hidden min-w-0 flex-1 items-center justify-center xl:flex"
          aria-label="Primary"
        >
          {primaryNav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const hasMega = "mega" in item && item.mega;

            return (
              <div
                key={item.href}
                className="shrink-0"
                onMouseEnter={() =>
                  openMenu(hasMega ? (item.mega as "services" | "solutions") : null)
                }
              >
                <Link
                  href={item.href}
                  className={cn(
                    "relative inline-flex whitespace-nowrap rounded-md px-2 py-2 text-[13px] font-medium tracking-tight transition-colors 2xl:px-2.5",
                    active ? "text-white" : "text-white/75 hover:text-white",
                  )}
                  aria-expanded={hasMega ? openMega === item.mega : undefined}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-2 -bottom-0.5 h-px origin-left scale-x-0 bg-[#f0c56a] transition-transform",
                      (active || openMega === (item as { mega?: string }).mega) && "scale-x-100",
                    )}
                  />
                </Link>
              </div>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md border border-white/25 text-white xl:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
      <div className={cn("hidden xl:block", openMega ? "pointer-events-auto" : "pointer-events-none")}>
        {openMega === "services" ? (
          <MegaMenu
            groups={serviceMegaGroups}
            featured={{
              href: "/services",
              title: "All services",
              description:
                "Software, data, cloud, AI, industrial OT, product, security, and support — pick what you need next.",
            }}
          />
        ) : null}
        {openMega === "solutions" ? (
          <MegaMenu
            groups={solutionMegaGroups}
            featured={{
              href: "/solutions",
              title: "All solutions",
              description:
                "Transformation programs that connect strategy to systems you can operate.",
            }}
          />
        ) : null}
      </div>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
