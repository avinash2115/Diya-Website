import { CtaBand } from "@/components/ui/cta-band";
import { LearnMore, SurfaceCard } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section } from "@/components/ui/section";
import { solutions } from "@/data/solutions";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Solutions",
  description:
    "Diya Softac solutions for digital transformation, enterprise modernization, data and AI programs, cloud, product development, automation, integration, and remote plant operations.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Programs built around a business outcome."
        description="When the work spans strategy, design, engineering, data, and cloud, we package it as a solution so delivery stays coordinated and the business keeps running."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ]}
        primaryCta={{ href: "/contact", label: "Contact Us" }}
      />
      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2">
            {solutions.map((solution) => (
              <SurfaceCard key={solution.slug} href={`/solutions/${solution.slug}`} className="h-full">
                <h2 className="font-display text-2xl font-semibold text-ink">{solution.title}</h2>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{solution.summary}</p>
                <LearnMore />
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand
        title="Need more than one service? Start with a solution talk."
        description="We will help you pick the order of work and what to ship first."
      />
    </>
  );
}
