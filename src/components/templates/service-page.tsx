import { ButtonLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { FaqSection } from "@/components/ui/faq";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { TechChipList } from "@/components/ui/tech-chip";
import type { Service } from "@/data/services";
import { serviceJsonLd } from "@/lib/seo";

export function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: service.title,
          description: service.summary,
          path: `/services/${service.slug}`,
        })}
      />
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.summary}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        primaryCta={{ href: "/contact", label: "Discuss Your Project" }}
        secondaryCta={{ href: "/contact", label: "Talk to an Expert" }}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Overview" title="What this work is for." />
            <p className="mt-6 max-w-2xl text-base leading-7 text-ink-muted">{service.overview}</p>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-surface/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-bright">
                Typical starting points
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-ink-muted">
                {service.useCases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Business challenges" title="Where this work usually begins." />
            <ul className="mt-8 space-y-3">
              {service.challenges.map((item) => (
                <li key={item} className="rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm leading-6 text-ink-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Capabilities" title="What we bring to the engagement." />
            <ul className="mt-8 space-y-3">
              {service.capabilities.map((item) => (
                <li key={item} className="rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm leading-6 text-ink-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading eyebrow="How we deliver" title="Steps you can review as we go." />
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {service.delivery.map((item) => (
              <li key={item} className="rounded-2xl border border-line bg-surface/50 p-6">
                <p className="text-sm leading-6 text-ink-muted">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container>
          <SectionHeading
            eyebrow="Technology landscape"
            title="Representative technologies for this work."
            description="Selections follow the problem and your existing estate. This is not an exhaustive or exclusive list."
          />
          <TechChipList items={service.technologies} className="mt-8" />
        </Container>
      </Section>
      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Use cases" title="Where this capability shows up." />
            <ul className="mt-8 space-y-3 text-sm leading-6 text-ink-muted">
              {service.useCases.map((item) => (
                <li key={item} className="border-l border-brand/40 pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Engagement" title="How teams typically work with us." />
            <ul className="mt-8 space-y-3">
              {service.engagement.map((item) => (
                <li key={item} className="rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm text-ink-muted">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/contact" arrow>
                Build With Us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
      {service.faqs.length ? <FaqSection items={service.faqs} /> : null}
      <CtaBand
        title={`Discuss ${service.title.toLowerCase()} with Diya Softac.`}
        description="Tell us what you want to change. We will reply with a clear next step."
      />
    </>
  );
}
