import { CtaBand } from "@/components/ui/cta-band";
import { LearnMore, SurfaceCard } from "@/components/ui/cards";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section } from "@/components/ui/section";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Explore Diya Softac services: software, AI, data, cloud, PLC programming, SCADA & HMI, control engineering, industrial automation, cybersecurity, and support.",
  path: "/services",
});

export default function ServicesPage() {
  const groups = Array.from(new Set(services.map((service) => service.category)));

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Services you can hire one at a time — or as one program."
        description="Software, data, cloud, AI, industrial systems, security, and support. Use a single service, or ask us to cover the full path."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
        primaryCta={{ href: "/contact", label: "Discuss Your Project" }}
      />
      {groups.map((group) => (
        <Section key={group} tone={group === groups[1] || group === groups[3] ? "elevated" : "default"}>
          <Container>
            <h2 className="font-display text-2xl font-semibold text-ink">{group}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {services
                .filter((service) => service.category === group)
                .map((service) => (
                  <SurfaceCard key={service.slug} href={`/services/${service.slug}`} className="h-full">
                    <h3 className="font-display text-xl font-semibold text-ink">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-muted">{service.summary}</p>
                    <LearnMore />
                  </SurfaceCard>
                ))}
            </div>
          </Container>
        </Section>
      ))}
      <CtaBand
        title="Not sure which service you need?"
        description="Describe the outcome. We will help you decide whether the next step is consulting, a product build, a platform program, or support."
      />
    </>
  );
}
