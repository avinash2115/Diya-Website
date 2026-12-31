import { CtaBand } from "@/components/ui/cta-band";
import { LearnMore, SurfaceCard } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section } from "@/components/ui/section";
import { industries } from "@/data/industries";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries",
  description:
    "Diya Softac applies software, data, cloud, and AI to the operating problems of healthcare, financial services, retail, manufacturing, logistics, and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology for how each industry actually runs."
        description="We apply the same engineering discipline to domain work: workflows, data, integrations, and the tools customers and operators use. We do not claim certifications we have not earned."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
      />
      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {industries.map((industry) => (
              <SurfaceCard key={industry.slug} href={`/industries/${industry.slug}`} className="h-full">
                <h2 className="font-display text-xl font-semibold text-ink">{industry.title}</h2>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{industry.summary}</p>
                <LearnMore />
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </Section>
      <CtaBand
        title="Tell us the industry problem. We will map a technology path."
        description="Domain context matters. So does being honest about what can change in a quarter."
      />
    </>
  );
}
