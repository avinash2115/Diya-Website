import {
  Boxes,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Factory,
  Layers3,
  LifeBuoy,
  Lock,
  PenTool,
  Puzzle,
  Rocket,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/animated-section";
import { ButtonLink } from "@/components/ui/button";
import { LearnMore, SurfaceCard } from "@/components/ui/cards";
import { ProductLifecycleGrid } from "@/components/ui/product-lifecycle";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { HeroVisual } from "@/components/home/hero-visual";
import { AiDataLogoMarquee, CloudLogoMarquee, IndustrialLogoMarquee, TechLogoMarquee } from "@/components/home/tech-logo-marquee";
import {
  capabilityChain,
  engagementModels,
  lifecycleSteps,
  whyUs,
} from "@/data/engagement";
import { homepageServices } from "@/data/services";

const serviceIcons = [
  Cpu,
  Brain,
  Layers3,
  Cloud,
  Boxes,
  PenTool,
  ShieldCheck,
  Workflow,
  Puzzle,
  Factory,
  Lock,
];

const lifecycleIcons = {
  search: Search,
  target: Target,
  "pen-tool": PenTool,
  code: Code2,
  puzzle: Puzzle,
  rocket: Rocket,
  "trending-up": TrendingUp,
  "life-buoy": LifeBuoy,
} as const;

export function HomeHero() {
  return (
    <section className="marketing-hero relative overflow-hidden pt-32 pb-24 sm:pt-36 lg:pt-40 lg:pb-32">
      <div className="bg-grid-light pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f0c56a]">
            <span className="h-px w-6 bg-[#f0c56a]" aria-hidden />
            Software, data, cloud, AI, and industrial systems
          </p>
          <h1 className="mt-5 max-w-xl text-balance font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl xl:text-[3.4rem] xl:leading-[1.08]">
            Build software that your team can run.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
            Diya Softac designs, builds, and supports software, data, cloud, AI,
            and industrial systems — from the first plan through launch and
            day-to-day operations.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink
              href="/contact"
              size="lg"
              className="w-full justify-center bg-white text-[#10145f] shadow-none hover:bg-[#f4f1ea] hover:text-[#10145f] sm:w-auto"
              arrow
            >
              Contact Us
            </ButtonLink>
            <ButtonLink
              href="/services"
              variant="secondary"
              size="lg"
              className="w-full justify-center border-white/35 bg-transparent text-white hover:border-white/55 hover:bg-white/10 hover:text-white sm:w-auto"
            >
              Explore Our Services
            </ButtonLink>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[420px] lg:col-span-6 lg:ml-auto lg:mr-0">
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_68%)]" />
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

export function CapabilityStatement() {
  return (
    <Section tone="elevated" className="py-16 sm:py-20">
      <Container>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-bright">
              <span className="h-px w-6 bg-[#c5922c]" aria-hidden />
              How we work
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              One team from the first brief to ongoing support.
            </h2>
            <p className="mt-4 text-ink-muted">
              Bring a product idea, a legacy system, or a plant challenge. We cover
              planning, build, launch, and the work that keeps it running.
            </p>
          </div>
        </FadeIn>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-y-2">
          {capabilityChain.map((item, index) => (
            <div key={item} className="flex items-center">
              <span className="rounded-md border border-line bg-white px-3 py-2 text-sm text-ink shadow-[0_6px_16px_rgba(16,20,95,0.06)] sm:px-4">
                {item}
              </span>
              {index < capabilityChain.length - 1 ? (
                <span className="mx-1.5 text-brand-bright sm:mx-2.5" aria-hidden>
                  →
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function WhatWeDo() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="What we do"
          title="Services matched to the work you need done."
          description="New products, modernization, data and AI, cloud, or plant systems — pick a focus, or ask us to own the full path."
        />
        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {homepageServices.map((service, index) => {
            const Icon = serviceIcons[index] ?? Cpu;
            return (
              <StaggerItem key={service.slug} className="h-full">
                <SurfaceCard href={`/services/${service.slug}`}>
                  <Icon className="size-5 text-brand-bright" aria-hidden />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink-muted">{service.description}</p>
                  <LearnMore />
                </SurfaceCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}

export function LifecycleSection() {
  return (
    <Section tone="elevated">
      <Container>
        <SectionHeading
          eyebrow="How we deliver"
          title="Join us at any stage, or ask us to stay for the full path."
          description="Each step has a clear output. Hire us for one stage or keep the same team from discovery through support."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {lifecycleSteps.map((step) => {
            const Icon = lifecycleIcons[step.icon];
            return (
              <div
                key={step.title}
                className="rounded-xl border border-line bg-white p-6 shadow-[0_1px_2px_rgba(16,20,95,0.04)]"
              >
                <div className="flex items-center gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink">{step.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-ink-muted">{step.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export function AiDataSection() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="AI & data"
          title="AI that sits in the workflow, backed by clean data."
          description="We build generative AI, machine learning, and analytics with evaluation, access control, and a clear place in daily work."
        />
        <div className="mt-8">
          <ButtonLink href="/services/artificial-intelligence" variant="secondary" arrow>
            Talk to an expert about AI
          </ButtonLink>
        </div>
      </Container>
      <div className="mt-12">
        <AiDataLogoMarquee />
      </div>
    </Section>
  );
}

export function EngineeringSection() {
  return (
    <Section tone="elevated">
      <Container>
        <SectionHeading
          eyebrow="Software engineering"
          title="The stack follows the problem."
          description="We build across the main web, backend, and mobile platforms, and leave the system clear enough for your team to own."
        />
      </Container>
      <div className="mt-12">
        <TechLogoMarquee />
      </div>
    </Section>
  );
}

export function CloudSection() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Cloud & DevOps"
          title="Cloud, pipelines, and ops that fit together."
          description="We work with AWS, Microsoft Azure, and Google Cloud based on your workloads, cost, and how your team wants to operate."
        />
      </Container>
      <div className="mt-12">
        <CloudLogoMarquee />
      </div>
    </Section>
  );
}

export function IndustrialSection() {
  return (
    <Section tone="elevated">
      <Container>
        <SectionHeading
          eyebrow="Industrial automation"
          title="Support plants from the office. Keep PLCs offline."
          description="Safety and control stay on site. Plant data leaves through a secure OT path. Engineers reach SCADA through MFA, a jump host, and a recorded session."
        />
        <div className="mt-8">
          <ButtonLink href="/services/industrial-automation" variant="secondary" arrow>
            Talk to an expert about industrial automation
          </ButtonLink>
        </div>
      </Container>
      <div className="mt-12">
        <IndustrialLogoMarquee />
      </div>
    </Section>
  );
}

export function ProductSection() {
  return (
    <Section tone="elevated">
      <Container>
        <SectionHeading
          eyebrow="Product engineering"
          title="From idea to first release, then the next version."
          description="One team for discovery, design, architecture, MVP, launch, and scale — for founders, innovation groups, and business units."
        />
        <div className="mt-10">
          <ProductLifecycleGrid />
        </div>
        <div className="mt-10">
          <ButtonLink href="/products" variant="secondary" arrow>
            See product engineering
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}

export function WhyUsSection() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Why Diya Softac"
          title="A delivery partner, not a body shop."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {whyUs.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function EngagementSection() {
  return (
    <Section tone="elevated">
      <Container>
        <SectionHeading
          eyebrow="Engagement models"
          title="Pick the shape of the engagement."
          description="These are how we structure delivery. They are not employment or legal claims."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {engagementModels.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-white p-6">
              <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
