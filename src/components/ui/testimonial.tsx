export type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export function TestimonialGrid({ items }: { items: TestimonialItem[] }) {
  if (!items.length) return null;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <figure key={`${item.name}-${item.company}`} className="rounded-2xl border border-line bg-surface/50 p-6">
          <blockquote className="text-base leading-7 text-ink">{item.quote}</blockquote>
          <figcaption className="mt-5 text-sm text-ink-muted">
            <span className="text-ink">{item.name}</span>
            <span className="block text-ink-subtle">
              {item.role}, {item.company}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
