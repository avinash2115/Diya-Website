import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/case-studies";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { siteConfig } from "@/lib/site-config";

const staticPaths = [
  "/",
  "/services",
  "/solutions",
  "/industries",
  "/technology",
  "/products",
  "/about",
  "/contact",
  "/consultation",
  "/case-studies",
  "/privacy-policy",
  "/terms-of-use",
  "/cookie-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...services.map((service) => `/services/${service.slug}`),
    ...solutions.map((solution) => `/solutions/${solution.slug}`),
    ...industries.map((industry) => `/industries/${industry.slug}`),
    ...caseStudies.map((study) => `/case-studies/${study.slug}`),
  ];

  return paths.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
