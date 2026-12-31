import { Section, SectionHeading, Container } from "@/components/ui/section";

export function FaqList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-medium text-ink marker:content-none">
            <span className="text-[15px] leading-6 sm:text-base">{item.question}</span>
            <span
              aria-hidden
              className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-ink-muted transition group-open:border-brand/40 group-open:text-brand-bright"
            >
              <span className="text-lg leading-none group-open:hidden">+</span>
              <span className="hidden text-lg leading-none group-open:inline">−</span>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-ink-muted sm:text-[15px]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({
  items,
  eyebrow = "Questions",
  title = "Frequently asked questions",
}: {
  items: { question: string; answer: string }[];
  eyebrow?: string;
  title?: string;
}) {
  return (
    <Section tone="elevated">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-12 max-w-3xl">
          <FaqList items={items} />
        </div>
      </Container>
    </Section>
  );
}
