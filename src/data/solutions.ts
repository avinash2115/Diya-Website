export type Solution = {
  slug: string;
  title: string;
  summary: string;
  overview: string;
  outcomes: string[];
  capabilities: string[];
  relatedServices: string[];
};

export const solutions: Solution[] = [
  {
    slug: "digital-transformation",
    title: "Digital Transformation",
    summary:
      "Align process, application, data, and infrastructure work so change shows up in daily operations.",
    overview:
      "Transformation drifts when every team runs its own project. Diya Softac works with leadership to name the outcomes that matter, then coordinate experience, software, data, and cloud work toward those goals. We stay involved in delivery so the program ships working systems, not just plans.",
    outcomes: [
      "A roadmap tied to customer and operational results.",
      "Priority journeys and systems redesigned and live in production.",
      "Named owners across technology, operations, and product.",
    ],
    capabilities: [
      "Current-state and target operating design",
      "Experience and process modernization",
      "Application and integration programs",
      "Data and reporting foundations",
      "Change-ready delivery plans",
    ],
    relatedServices: ["it-consulting", "software-development", "product-design", "cloud"],
  },
  {
    slug: "enterprise-modernization",
    title: "Enterprise Modernization",
    summary:
      "Update legacy applications while the business keeps running on them.",
    overview:
      "You rarely get a clean pause to replace a core system. We assess the estate, pick a strategy per application, and use coexistence patterns so value lands in stages. Decisions are explicit: encapsulate, replace a slice, integrate, or leave in place for now.",
    outcomes: [
      "A portfolio view with a stated approach for each key system.",
      "Lower change risk on the applications that matter most.",
      "A path your internal teams can continue after early releases.",
    ],
    capabilities: [
      "Application portfolio assessment",
      "Strangler and coexistence architectures",
      "Re-platforming and API extraction",
      "Data migration and dual-run planning",
      "UI replacement in increments",
    ],
    relatedServices: ["application-modernization", "enterprise-applications", "api-integration", "quality-engineering"],
  },
  {
    slug: "data-transformation",
    title: "Data Transformation",
    summary:
      "Modern data platforms and analytics that executives and operators will actually use.",
    overview:
      "Success means one important metric can be explained the same way everywhere. We build the platform, pipelines, models, and access layers behind reporting, operations, and later AI. Governance is a daily practice: ownership, quality checks, and clear definitions.",
    outcomes: [
      "A warehouse or lakehouse mapped to business domains.",
      "Pipelines that replace manual extracts for priority subjects.",
      "Shared definitions that cut reconciliation meetings.",
    ],
    capabilities: [
      "Platform and warehouse architecture",
      "ETL / ELT implementation",
      "Analytical modeling",
      "Quality and catalog practices",
      "Migration from legacy BI stacks",
    ],
    relatedServices: ["data-engineering", "artificial-intelligence", "cloud", "it-consulting"],
  },
  {
    slug: "ai-transformation",
    title: "AI Transformation",
    summary:
      "Pick a few AI use cases, ship them inside real workflows, and keep improving them.",
    overview:
      "AI programs fail when they stop at model demos. We select use cases with owners, prepare data, design the human steps, and deploy systems people touch every week. Classical ML and LLM work both fit when the workflow and evaluation are clear.",
    outcomes: [
      "A short list of use cases with quality targets and named owners.",
      "Pilot or production systems grounded in your data.",
      "A routine for evaluation, monitoring, and updates.",
    ],
    capabilities: [
      "Use-case selection and feasibility",
      "Data readiness for AI",
      "LLM, RAG, and classical ML delivery",
      "Application integration",
      "Evaluation and operating practices",
    ],
    relatedServices: ["artificial-intelligence", "generative-ai", "data-engineering", "software-development"],
  },
  {
    slug: "cloud-transformation",
    title: "Cloud Transformation",
    summary:
      "Move and modernize workloads with cost, security, and operations in the same plan.",
    overview:
      "Cloud spend only helps when identity, environments, delivery, and app design improve together. We plan migrations, build landing zones, and modernize workloads with clear payoff. We will also tell you what should stay on premises when that is the better fit.",
    outcomes: [
      "A workload plan with owners and order of migration.",
      "Reproducible environments and a clear path to production.",
      "Stronger practices for cost, identity, and day-two ops.",
    ],
    capabilities: [
      "Landing-zone and account structure",
      "Migration factory patterns",
      "Application modernization on cloud targets",
      "Infrastructure as code",
      "Observability and operations handover",
    ],
    relatedServices: ["cloud", "devops", "application-modernization", "cybersecurity"],
  },
  {
    slug: "product-development",
    title: "Product Development",
    summary:
      "From concept to launch with strategy, design, engineering, and ops in one program.",
    overview:
      "Product development at Diya Softac covers discovery, offer definition, UX, architecture, MVP build, launch, and what comes after. Startups, corporate innovation groups, and business units partner with us when they want product depth, not ticket throughput.",
    outcomes: [
      "A defined product and a release users can evaluate.",
      "Architecture ready for the next set of features.",
      "Instrumentation so roadmap calls use real usage data.",
    ],
    capabilities: [
      "Discovery and product strategy",
      "UX and interface design",
      "MVP and full-stack engineering",
      "Quality and launch operations",
      "Post-launch iteration",
    ],
    relatedServices: ["product-engineering", "product-design", "software-development", "quality-engineering"],
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    summary:
      "Shorten operational workflows while keeping steps visible and owned.",
    overview:
      "We document the process, remove steps that add no value, then automate with APIs and orchestration. RPA is for screens that offer no integration. Exceptions stay with people, and every automated path is monitored.",
    outcomes: [
      "Faster priority workflows with fewer manual handoffs.",
      "Clear exception handling when automation cannot decide.",
      "Documentation so operators still understand the flow.",
    ],
    capabilities: [
      "Process discovery",
      "API-first automation",
      "RPA for interface-bound systems",
      "Human approvals and controls",
      "Monitoring of automated work",
    ],
    relatedServices: ["automation", "api-integration", "enterprise-applications", "generative-ai"],
  },
  {
    slug: "application-integration",
    title: "Application Integration",
    summary:
      "Connect CRM, finance, operations, and custom apps so data and events stay aligned.",
    overview:
      "Disconnected tools force reconciliation by hand. We design APIs, events, and sync patterns so records match and new systems plug in without another spaghetti integration. Ownership, versioning, and monitoring are part of the design.",
    outcomes: [
      "Priority systems sharing consistent records or event streams.",
      "Less manual reconciliation on critical processes.",
      "An interface catalog your team can grow.",
    ],
    capabilities: [
      "API and event architecture",
      "System-to-system implementation",
      "Partner interface programs",
      "Synchronization and reconciliation",
      "Observability for integrations",
    ],
    relatedServices: ["api-integration", "data-engineering", "enterprise-applications", "automation"],
  },
  {
    slug: "industrial-remote-operations",
    title: "Remote Plant Operations",
    summary:
      "Support PLC and SCADA from the office with outbound telemetry, gated engineering access, and local control if WAN fails.",
    overview:
      "Plants should not need a flight for every triage call. This program links shop-floor systems to central engineering: dashboards for alarms and counts, and a controlled channel for changes with MFA, a plant jump host, session recording, and written approval to download logic. PLCs stay off the public internet. Safety stays on the floor.",
    outcomes: [
      "A documented path from office engineering to plant systems.",
      "Live visibility into alarms, counts, and utilities without exposing PLCs.",
      "Change logs, backups, and access records the plant can audit.",
    ],
    capabilities: [
      "OT DMZ and outbound data path (OPC UA / MQTT)",
      "Zero-trust style remote access to engineering stations",
      "Multi-plant monitoring consoles",
      "PLC and SCADA change control",
      "Integration of OT signals into MES, ERP, and data platforms",
    ],
    relatedServices: ["industrial-automation", "cybersecurity", "data-engineering", "cloud"],
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}