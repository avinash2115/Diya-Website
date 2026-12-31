import { CtaBand } from "@/components/ui/cta-band";
import { PageHero } from "@/components/ui/page-hero";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { ProductLifecycleGrid } from "@/components/ui/product-lifecycle";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Products & Product Engineering",
  description:
    "Diya Softac product engineering takes concepts from discovery and design through MVP, launch, and continued evolution.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Take a product from idea to launch."
        description="Discovery, strategy, UX, architecture, MVP, quality, launch, and scale — for founders, innovation groups, and business units."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ]}
        primaryCta={{ href: "/contact", label: "Build With Us" }}
        secondaryCta={{ href: "/services/product-engineering", label: "Product engineering service" }}
      />
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Lifecycle"
            title="Join at any stage of the product path."
            description="Some teams start with a sketch. Others have an MVP that proved demand and now needs a stronger foundation."
          />
          <div className="mt-12">
            <ProductLifecycleGrid />
          </div>
        </Container>
      </Section>
      <Section tone="elevated">
        <Container className="grid gap-8 lg:grid-cols-3">
          {[
            {
              title: "New products",
              body: "Define the user, the offer, and the smallest complete first version. Design and engineer it as one team.",
            },
            {
              title: "Product acceleration",
              body: "Add a dedicated product engineering squad beside your founder, CPO, or internal lead.",
            },
            {
              title: "After the MVP",
              body: "Stabilize architecture, quality, and ops so the next features rest on a solid base.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-line bg-surface/50 p-6">
              <h2 className="font-display text-xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{item.body}</p>
            </div>
          ))}
        </Container>
      </Section>
      <CtaBand
        title="Have a product to take to market?"
        description="Bring the concept, the constraints, or the current build. We will outline a sensible first release."
      />
    </>
  );
}
