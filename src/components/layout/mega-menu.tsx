import Link from "next/link";
import type { MegaGroup } from "@/data/navigation";

export function MegaMenu({
  groups,
  featured,
}: {
  groups: MegaGroup[];
  featured?: { href: string; title: string; description: string };
}) {
  return (
    <div className="border-t border-line bg-white/95 shadow-[0_24px_60px_rgba(16,40,80,0.12)] backdrop-blur-xl">
      <div className="max-h-[min(70vh,calc(100dvh-5.5rem))] overflow-y-auto overscroll-contain">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-6 xl:grid-cols-12 xl:gap-8 xl:px-8 xl:py-7">
          <div className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 xl:col-span-9 xl:grid-cols-3 2xl:grid-cols-4">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-chrome-dim">
                  {group.title}
                </p>
                <ul className="space-y-0.5">
                  {group.items.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        className="block rounded-lg px-2 py-1.5 transition-colors hover:bg-brand-soft"
                      >
                        <span className="block text-sm font-medium text-ink">{item.label}</span>
                        {item.description ? (
                          <span className="mt-0.5 block text-xs leading-5 text-ink-subtle">
                            {item.description}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {featured ? (
            <div className="border-t border-line pt-5 xl:col-span-3 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-bright">
                Start here
              </p>
              <Link href={featured.href} className="mt-3 block">
                <span className="font-display text-lg font-semibold text-ink">{featured.title}</span>
                <span className="mt-2 block text-sm leading-6 text-ink-muted">
                  {featured.description}
                </span>
                <span className="mt-3 inline-block text-sm font-medium text-brand-bright">
                  View all →
                </span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
