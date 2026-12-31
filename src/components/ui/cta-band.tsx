import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export function CtaBand({
  eyebrow = "Next step",
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Contact Us",
  secondaryHref = "/services",
  secondaryLabel = "Explore Our Services",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="theme-inverse relative overflow-hidden bg-[#10145f] py-20 sm:py-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(246,169,26,0.16),transparent_46%)]" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-bright">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-5 text-base leading-7 text-ink-muted">{description}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink
              href={primaryHref}
              size="lg"
              className="w-full justify-center bg-white text-[#10145f] shadow-none hover:bg-[#f4f1ea] hover:text-[#10145f] sm:w-auto"
              arrow
            >
              {primaryLabel}
            </ButtonLink>
            <ButtonLink
              href={secondaryHref}
              variant="secondary"
              size="lg"
              className="w-full justify-center border-white/30 bg-transparent text-white hover:border-white/50 hover:bg-white/10 hover:text-white sm:w-auto"
            >
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
