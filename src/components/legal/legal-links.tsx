"use client";

import { useState } from "react";
import { LegalModal } from "@/components/legal/legal-modal";
import { type LegalDocId } from "@/data/legal";
import { cn } from "@/lib/utils";

const links: { id: LegalDocId; label: string }[] = [
  { id: "privacy", label: "Privacy Policy" },
  { id: "terms", label: "Terms of Use" },
  { id: "cookies", label: "Cookie Policy" },
];

export function LegalFooterLinks() {
  const [openDoc, setOpenDoc] = useState<LegalDocId | null>(null);

  return (
    <>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-chrome-dim">Legal</p>
      <ul className="mt-3 space-y-2">
        {links.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setOpenDoc(item.id)}
              className="text-left text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      {openDoc ? <LegalModal docId={openDoc} onClose={() => setOpenDoc(null)} /> : null}
    </>
  );
}

export function LegalInlineLinks({ className }: { className?: string }) {
  const [openDoc, setOpenDoc] = useState<LegalDocId | null>(null);

  return (
    <>
      <ul className={cn("flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-subtle", className)}>
        {links.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => setOpenDoc(item.id)} className="hover:text-ink">
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      {openDoc ? <LegalModal docId={openDoc} onClose={() => setOpenDoc(null)} /> : null}
    </>
  );
}
