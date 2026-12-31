import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { TechChipList } from "@/components/ui/tech-chip";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return buildMetadata({
    title: `${study.title} — Case Study`,
    description: study.excerpt,
    path: `/case-studies/${study.slug}`,
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <>
      <PageHero
        eyebrow={study.industry}
        title={study.title}
        description={study.excerpt}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ]}
      />
      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Challenge" title="The business problem." />
            <p className="mt-6 text-base leading-7 text-ink-muted">{study.challenge}</p>
          </div>
          <div>
            <SectionHeading eyebrow="Situation" title="What was already true." />
            <p className="mt-6 text-base leading-7 text-ink-muted">{study.situation}</p>
          </div>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container>
          <SectionHeading eyebrow="Approach" title="How the work was sequenced." />
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {study.approach.map((item) => (
              <li key={item} className="rounded-2xl border border-line bg-surface/50 p-6 text-sm leading-6 text-ink-muted">
                <p>{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
      <Section>
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Technology" title="What we ran on." />
            <TechChipList items={study.technology} className="mt-6" />
          </div>
          <div>
            <SectionHeading eyebrow="Implementation" title="What we built." />
            <ul className="mt-6 space-y-3 text-sm leading-6 text-ink-muted">
              {study.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container>
          <SectionHeading eyebrow="Architecture" title="Solution visualization." />
          <div className="mt-8 flex flex-col gap-3">
            {study.visualization.map((step) => (
              <div
                key={`${step.from}-${step.to}`}
                className="flex flex-col gap-2 rounded-2xl border border-line bg-surface/50 p-5 sm:flex-row sm:items-center"
              >
                <span className="rounded-lg bg-bg px-3 py-2 text-sm text-ink">{step.from}</span>
                <span className="text-brand-bright" aria-hidden>
                  →
                </span>
                <span className="rounded-lg bg-bg px-3 py-2 text-sm text-ink">{step.to}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Outcome" title="What changed in production." />
          <p className="mt-6 text-base leading-7 text-ink-muted">{study.outcome}</p>
        </Container>
      </Section>
      <CtaBand
        title="If this looks like your situation, talk to us."
        description="We’ll map the same kind of delivery to your systems and constraints."
      />
    </>
  );
}
