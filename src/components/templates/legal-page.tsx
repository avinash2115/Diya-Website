import { PageHero } from "@/components/ui/page-hero";
import { Container, Section } from "@/components/ui/section";

export function LegalPage({
  title,
  description,
  path,
  lastUpdated,
  sections,
}: {
  title: string;
  description: string;
  path: string;
  lastUpdated?: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        description={description}
        crumbs={[
          { name: "Home", path: "/" },
          { name: title, path },
        ]}
      />
      <Section>
        <Container className="max-w-3xl space-y-10">
          {lastUpdated ? (
            <p className="text-sm text-ink-subtle">Last updated: {lastUpdated}</p>
          ) : null}
          {sections.map((section) => (
            <article key={section.heading}>
              <h2 className="font-display text-2xl font-semibold text-ink">{section.heading}</h2>
              <p className="mt-3 text-base leading-7 text-ink-muted">{section.body}</p>
            </article>
          ))}
        </Container>
      </Section>
    </>
  );
}
