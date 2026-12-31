"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ButtonLink } from "@/components/ui/button";
import { LegalInlineLinks } from "@/components/legal/legal-links";
import {
  primaryNav,
  serviceMegaGroups,
  solutionMegaGroups,
} from "@/data/navigation";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[80] xl:hidden"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu overlay"
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute inset-y-0 right-0 flex h-dvh w-[min(100%,22rem)] flex-col bg-white shadow-[-16px_0_40px_rgba(16,40,80,0.12)]"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28 }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                className="grid size-10 place-items-center rounded-md border border-line text-ink"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <Accordion title="Services" href="/services" groups={serviceMegaGroups} onClose={onClose} />
              <Accordion title="Solutions" href="/solutions" groups={solutionMegaGroups} onClose={onClose} />
              {primaryNav
                .filter((item) => !("mega" in item))
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="block border-b border-line py-3.5 text-base font-medium text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
            </div>
            <div className="border-t border-line p-5">
              <ButtonLink href="/contact" className="w-full" arrow>
                Contact Us
              </ButtonLink>
              <LegalInlineLinks className="mt-4" />
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

function Accordion({
  title,
  href,
  groups,
  onClose,
}: {
  title: string;
  href: string;
  groups: { title: string; items: { label: string; href: string }[] }[];
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between">
        <Link href={href} onClick={onClose} className="py-3.5 text-base font-medium text-ink">
          {title}
        </Link>
        <button
          type="button"
          className="grid size-10 place-items-center text-ink-muted"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Toggle {title} submenu</span>
          <ChevronDown className={`size-4 transition ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      {open ? (
        <div className="pb-4">
          {groups.map((group) => (
            <div key={group.title} className="mb-3">
              <p className="mb-1 text-[11px] uppercase tracking-[0.18em] text-chrome-dim">
                {group.title}
              </p>
              {group.items.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  onClick={onClose}
                  className="block py-1.5 text-sm text-ink-muted hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
