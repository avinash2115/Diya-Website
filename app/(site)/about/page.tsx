import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { aboutValues, whyUs } from "@/data/engagement";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Diya Softac plans, builds, launches, and supports software, data, cloud, AI, and industrial systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Diya Softac"
        title="A technology team focused on delivery."
        description="Diya Softac builds and supports software, products, data, cloud, AI, and industrial systems — from the first brief through ongoing support."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Mission" title="Ship technology people can use and maintain." />
            <p className="mt-6 text-base leading-7 text-ink-muted">
              We design, build, and run systems that help companies serve customers, run operations,
              and make decisions. Success means the software is in daily use and your team can keep
              changing it.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Vision" title="A partner you call for the next chapter, not just the next ticket." />
            <p className="mt-6 text-base leading-7 text-ink-muted">
              We aim to be the team a founder, CTO, or operations leader trusts for architecture,
              product judgment, and delivery — from the first conversation through the years after
              launch.
            </p>
          </div>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container>
          <SectionHeading
            eyebrow="Approach"
            title="Start with the work. Then choose the stack."
            description="We learn the users, the process, and the constraints first. Then we set architecture, team shape, and release order. New ideas matter when they survive real use."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Learn the process first",
                body: "Discovery stays short and specific. We spend time on how work happens today before we prescribe a plan.",
              },
              {
                title: "Design UX and architecture together",
                body: "Screens, data, and system boundaries are one problem. Split them too early and delivery stalls.",
              },
              {
                title: "Leave it ownable",
                body: "Docs, tests, and runbooks ship with the software. A black box is not finished work.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-surface/50 p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <SectionHeading eyebrow="Values" title="How we like to work." />
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {aboutValues.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-surface/50 p-6">
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container>
          <SectionHeading eyebrow="Why us" title="Why teams keep working with Diya Softac." />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {whyUs.map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-surface/50 p-6">
                <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Company" title="Diya Softac" />
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {[
              ["Legal name", siteConfig.legalName],
              ["Office", siteConfig.address],
              ["Email", siteConfig.email],
            ].map(([term, detail]) => (
              <div key={term} className="grid gap-2 py-4 sm:grid-cols-3">
                <dt className="text-sm text-ink-subtle">{term}</dt>
                <dd className="text-sm text-ink-muted sm:col-span-2">{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
      <CtaBand
        title="Want to talk through a project?"
        description="Tell us the work, the constraints, and what a good next ninety days would look like."
      />
    </>
  );
}
