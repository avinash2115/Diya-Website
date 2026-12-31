"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { getLegalDocument, type LegalDocId } from "@/data/legal";

export function LegalModal({
  docId,
  onClose,
}: {
  docId: LegalDocId;
  onClose: () => void;
}) {
  const doc = getLegalDocument(docId);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [mounted, onClose]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[min(72vh,34rem)] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_80px_rgba(16,40,80,0.28)]"
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <h2 id={titleId} className="font-display text-lg font-semibold tracking-tight text-ink">
              {doc.title}
            </h2>
            <p className="mt-1 text-xs text-ink-subtle">Updated {doc.lastUpdated}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-ink-muted transition hover:bg-surface hover:text-ink"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4">
          <p className="text-sm leading-6 text-ink-muted">{doc.description}</p>
          <div className="mt-5 space-y-5">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="text-sm font-semibold text-ink">{section.heading}</h3>
                <p className="mt-1.5 text-sm leading-6 text-ink-muted">{section.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
