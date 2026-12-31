import { Breadcrumbs, type Crumb } from "@/components/ui/breadcrumbs";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  primaryCta,
  secondaryCta,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
}) {
  return (
    <section className="marketing-hero relative overflow-hidden pt-32 pb-24 sm:pt-36 sm:pb-28">
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        {eyebrow ? (
          <p className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f0c56a]">
            <span className="h-px w-6 bg-[#f0c56a]" aria-hidden />
            {eyebrow}
          </p>
        ) : null}
        <h1 className="max-w-4xl text-balance font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl xl:text-[3.25rem] xl:leading-[1.1]">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">{description}</p>
        ) : null}
        {primaryCta || secondaryCta ? (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {primaryCta ? (
              <ButtonLink
                href={primaryCta.href}
                size="lg"
                className="w-full justify-center bg-white text-[#10145f] shadow-none hover:bg-[#f4f1ea] hover:text-[#10145f] sm:w-auto"
                arrow
              >
                {primaryCta.label}
              </ButtonLink>
            ) : null}
            {secondaryCta ? (
              <ButtonLink
                href={secondaryCta.href}
                variant="secondary"
                size="lg"
                className="w-full justify-center border-white/35 bg-transparent text-white hover:border-white/55 hover:bg-white/10 hover:text-white sm:w-auto"
              >
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
