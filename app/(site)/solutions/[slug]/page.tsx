import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui/cta-band";
import { LearnMore, SurfaceCard } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { getService } from "@/data/services";
import { getSolution, solutions } from "@/data/solutions";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return buildMetadata({
    title: solution.title,
    description: solution.summary,
    path: `/solutions/${solution.slug}`,
  });
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const related = solution.relatedServices
    .map((item) => getService(item))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageHero
        eyebrow="Solution"
        title={solution.title}
        description={solution.summary}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: solution.title, path: `/solutions/${solution.slug}` },
        ]}
        primaryCta={{ href: "/contact", label: "Contact Us" }}
      />
      <Section>
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Overview" title="What this program is designed to change." />
          <p className="mt-6 text-base leading-7 text-ink-muted">{solution.overview}</p>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Outcomes" title="What a successful engagement looks like." />
            <ul className="mt-8 space-y-3">
              {solution.outcomes.map((item) => (
                <li key={item} className="rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm leading-6 text-ink-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Capabilities" title="The work inside the program." />
            <ul className="mt-8 space-y-3">
              {solution.capabilities.map((item) => (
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
          <SectionHeading eyebrow="Related services" title="Disciplines this solution typically draws on." />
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
        title={`Explore a ${solution.title.toLowerCase()} program.`}
        description="We will start with the outcome you need in the next two quarters, then the architecture behind it."
      />
    </>
  );
}
