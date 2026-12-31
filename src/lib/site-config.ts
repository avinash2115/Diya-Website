export const siteConfig = {
  name: "Diya Softac",
  legalName: "Diya Softac",
  tagline: "Build software that your team can run.",
  description:
    "Diya Softac plans, builds, launches, and supports software, data, cloud, AI, CRM operations, and industrial systems.",
  shortDescription:
    "We plan, build, launch, and support the systems your teams rely on every day.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.diyasoftac.com",
  locale: "en",
  email: process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? "hr@diyasoftac.com",
  phone: process.env.NEXT_PUBLIC_COMPANY_PHONE ?? "",
  address:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ??
    "5900 Balcones Drive STE 16279, Austin, Texas 78731",
  addressLines: {
    street: "5900 Balcones Drive STE 16279",
    locality: "Austin",
    region: "Texas",
    postalCode: "78731",
    country: "United States",
    countryCode: "US",
  },
  market: "",
  deliveryLocation: process.env.NEXT_PUBLIC_COMPANY_DELIVERY_LOCATION ?? "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
  meetingUrl: process.env.NEXT_PUBLIC_MEETING_URL ?? "",
  logo: "/diya-logo.png",
  logoOnDark: "/diya-logo.png",
  mark: "/diya-logo.png",
  favicon: "/icon.png",
  appleIcon: "/diya-logo.png",
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
    linkedinPartnerId: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
