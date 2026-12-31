import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LegalFooterLinks } from "@/components/legal/legal-footer-links";
import { Container } from "@/components/ui/section";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-inverse border-t border-white/10 bg-[#0c103f]">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo size="lg" onDark />
            <p className="mt-6 max-w-sm text-sm leading-6 text-ink-muted">
              {siteConfig.shortDescription}
            </p>
            <dl className="mt-6 space-y-2 text-sm text-ink-subtle">
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a className="hover:text-ink" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="sr-only">Location</dt>
                <dd className="break-words">{siteConfig.address}</dd>
              </div>
            </dl>
            {siteConfig.linkedin ? (
              <a
                href={siteConfig.linkedin}
                className="mt-5 inline-block text-sm text-brand-bright hover:text-ink"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <NavColumn title="Company" items={footerNav.company} />
            <NavColumn title="Services" items={footerNav.services} />
            <NavColumn title="Solutions" items={footerNav.solutions} />
            <div>
              <NavColumn title="Resources" items={footerNav.resources} />
              <LegalFooterLinks />
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>Planning, build, launch, and long-term technical support.</p>
        </div>
      </Container>
    </footer>
  );
}

function NavColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-chrome-dim">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-ink-muted transition-colors hover:text-ink">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
