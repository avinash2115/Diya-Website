import { CtaBand } from "@/components/ui/cta-band";
import { FaqSection } from "@/components/ui/faq";
import {
  AiDataSection,
  CapabilityStatement,
  CloudSection,
  EngagementSection,
  EngineeringSection,
  HomeHero,
  IndustrialSection,
  LifecycleSection,
  ProductSection,
  WhatWeDo,
  WhyUsSection,
} from "@/components/home/home-sections";
import { generalFaqs } from "@/data/engagement";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Diya Softac | Software, Data, Cloud & Industrial Technology",
  description:
    "Diya Softac plans, builds, launches, and supports software, data, cloud, AI, and industrial systems.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CapabilityStatement />
      <WhatWeDo />
      <LifecycleSection />
      <AiDataSection />
      <EngineeringSection />
      <CloudSection />
      <IndustrialSection />
      <ProductSection />
      <WhyUsSection />
      <EngagementSection />
      <FaqSection items={generalFaqs} title="Questions teams usually ask first" />
      <CtaBand
        title="Tell us what you need built or fixed."
        description="Share a product idea, a legacy system, a data gap, or a plant challenge. We will reply with a clear next step."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
