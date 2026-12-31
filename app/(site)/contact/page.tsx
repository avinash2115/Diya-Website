import { PageHero } from "@/components/ui/page-hero";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Container, Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Diya Softac about software, products, data, cloud, AI, industrial systems, or modernization.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Diya Softac."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <Section>
        <Container className="max-w-xl">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_16px_40px_rgba(16,40,80,0.06)]">
            <BrandLogo size="lg" />
            <p className="mt-5 text-sm leading-6 text-ink-muted">
              {siteConfig.legalName}. {siteConfig.shortDescription}
            </p>
            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-chrome-dim">Email</dt>
                <dd className="mt-1 text-ink-muted">
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-ink">
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-chrome-dim">Office</dt>
                <dd className="mt-1 break-words text-ink-muted">{siteConfig.address}</dd>
              </div>
            </dl>
          </div>
        </Container>
      </Section>
    </>
  );
}
