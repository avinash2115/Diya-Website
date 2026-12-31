import { CaseStudyCard } from "@/components/ui/cards";
import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section } from "@/components/ui/section";
import { caseStudies } from "@/data/case-studies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Case Studies",
  description:
    "How Diya Softac delivers data modernization, AI assistants, and application modernization in production.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title="Work we put into production."
        description="Real delivery stories — the problem, the approach, and what changed once the system was live."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ]}
      />
      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {caseStudies.map((study) => (
              <CaseStudyCard
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                title={study.title}
                industry={study.industry}
                excerpt={study.excerpt}
              />
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand
        title="Want to walk through a program like this?"
        description="We can discuss the challenge, the approach, and what shipping looks like for your team."
      />
    </>
  );
}
