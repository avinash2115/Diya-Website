import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { SurfaceCard, LearnMore } from "@/components/ui/cards";
import { getIndustry, industries } from "@/data/industries";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return buildMetadata({
    title: `${industry.title} technology`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const related = industry.relevantServices
    .map((item) => getService(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={industry.title}
        description={industry.summary}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
          { name: industry.title, path: `/industries/${industry.slug}` },
        ]}
        primaryCta={{ href: "/contact", label: "Talk to an Expert" }}
      />
      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Common challenges" title="Where technology usually helps." />
            <ul className="mt-8 space-y-3">
              {industry.challenges.map((item) => (
                <li key={item} className="rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm leading-6 text-ink-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="How we help" title="Work that fits how this industry actually runs." />
            <ul className="mt-8 space-y-3">
              {industry.howWeHelp.map((item) => (
                <li key={item} className="rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm leading-6 text-ink-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container>
          <SectionHeading eyebrow="Related services" title="Capabilities often used in this domain." />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {related.map((service) => (
              <SurfaceCard key={service.slug} href={`/services/${service.slug}`}>
                <h3 className="font-display text-lg font-semibold text-ink">{service.title}</h3>
                <p className="mt-2 text-sm text-ink-muted">{service.summary}</p>
                <LearnMore />
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand
        title={`Discuss ${industry.title.toLowerCase()} technology with Diya Softac.`}
        description="Share the process or product you want to improve. We will say where we can help and where we cannot."
      />
    </>
  );
}
