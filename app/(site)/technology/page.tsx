import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { TechChipList } from "@/components/ui/tech-chip";
import { technologyGroups } from "@/data/technologies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technology & Expertise",
  description:
    "A structured view of the technologies Diya Softac works with across AI, data, cloud, industrial automation, frontend, backend, mobile, DevOps, security, and analytics.",
  path: "/technology",
});

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="Tools grouped by the job they do."
        description="We pick technology based on the problem, what you already run, and who will maintain the result."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Technology", path: "/technology" },
        ]}
      />
      <Section>
        <Container>
          <SectionHeading
            title="Categories we work across."
            description="A representative map — not a promise that every tool appears on every project."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {technologyGroups.map((group) => (
              <div key={group.name} className="rounded-2xl border border-line bg-surface/50 p-6">
                <h2 className="font-display text-xl font-semibold text-ink">{group.name}</h2>
                <TechChipList items={group.items} className="mt-5" />
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand
        title="Share your constraints. We will recommend a stack."
        description="If you already have a platform that works, we will keep it unless there is a clear reason to change."
      />
    </>
  );
}
