import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SurfaceCard({
  children,
  className,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
}) {
  const classes = cn(
    "group relative flex h-full w-full flex-col rounded-xl border border-line bg-white p-6 shadow-[0_10px_28px_rgba(16,20,95,0.06)] transition-colors duration-200 sm:p-7",
    "hover:border-brand/30 hover:shadow-[0_16px_34px_rgba(16,20,95,0.1)]",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <div className={classes}>{children}</div>;
}

export function LearnMore() {
  return (
    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-brand-bright">
      Learn more
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

export function CaseStudyCard({
  href,
  title,
  industry,
  excerpt,
}: {
  href: string;
  title: string;
  industry: string;
  excerpt: string;
}) {
  return (
    <SurfaceCard href={href} className="flex h-full flex-col">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-chrome-dim">
        {industry}
      </p>
      <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-ink-muted">{excerpt}</p>
      <LearnMore />
    </SurfaceCard>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong bg-surface/40 px-6 py-16 text-center">
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-muted">{description}</p>
    </div>
  );
}
