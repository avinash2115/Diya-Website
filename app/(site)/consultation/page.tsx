import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { projectTypes } from "@/data/forms";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Request a Consultation",
  description:
    "Request a Diya Softac consultation for a product, application, data platform, AI, cloud, industrial, or modernization project.",
  path: "/consultation",
});

export default function ConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Consultation"
        title="Book a project conversation."
        description="Use this form when you want a focused discussion about a product, platform, plant system, or modernization plan."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Consultation", path: "/consultation" },
        ]}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="We can discuss"
              title="Bring the work as it stands today."
            />
            <ul className="mt-8 space-y-2">
              {projectTypes.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <InquiryForm variant="consultation" />
          </div>
        </Container>
      </Section>
    </>
  );
}
