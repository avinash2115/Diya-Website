export type Industry = {
  slug: string;
  title: string;
  summary: string;
  challenges: string[];
  howWeHelp: string[];
  relevantServices: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    summary:
      "Software and data for care delivery, patient-facing tools, and the teams that run the operation.",
    challenges: [
      "Scheduling, records, and billing often sit in separate systems.",
      "Staff coordinate by phone and email instead of focusing on patients.",
      "Leaders lack one trustworthy view of performance.",
    ],
    howWeHelp: [
      "Portals, workflows, and integrations alongside clinical and admin systems.",
      "Reporting and data platforms operations and leadership use daily.",
      "Experiences for patients, providers, and staff with fewer steps.",
    ],
    relevantServices: ["enterprise-applications", "api-integration", "data-engineering", "product-design"],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    summary:
      "Applications, data, and integrations where accuracy and audit trails matter.",
    challenges: [
      "Legacy cores block new products and partner channels.",
      "Reconciliation still lives in spreadsheets.",
      "Digital experiences do not match the rigor of the business.",
    ],
    howWeHelp: [
      "Customer and advisor apps with controls designed in from the start.",
      "Core systems connected so records move without rekeying.",
      "Data models finance, risk, and operations can share.",
    ],
    relevantServices: ["software-development", "api-integration", "cybersecurity", "data-engineering"],
  },
  {
    slug: "banking",
    title: "Banking",
    summary:
      "Digital channels and internal platforms sized for banking operations and compliance.",
    challenges: [
      "Core systems are stable but hard to extend.",
      "Mobile and web lag customer expectations.",
      "Payments, servicing, and onboarding sprawl across integrations.",
    ],
    howWeHelp: [
      "New capability layered on core platforms without a risky rip-and-replace.",
      "Digital onboarding and servicing with clear handoffs to operations.",
      "Cleaner data movement between channels, back office, and reporting.",
    ],
    relevantServices: ["application-modernization", "web-development", "api-integration", "cybersecurity"],
  },
  {
    slug: "insurance",
    title: "Insurance",
    summary:
      "Apps and data for quoting, policy service, claims, and partners across the policy lifecycle.",
    challenges: [
      "Intake and claims still depend on documents and manual entry.",
      "Broker, agent, and customer portals feel disconnected.",
      "Limited visibility from first notice through settlement.",
    ],
    howWeHelp: [
      "Workflow apps for intake, exceptions, and status.",
      "Policy admin, CRM, and document systems linked together.",
      "Reporting operations and executives can rely on.",
    ],
    relevantServices: ["enterprise-applications", "automation", "data-engineering", "product-engineering"],
  },
  {
    slug: "retail",
    title: "Retail",
    summary:
      "Systems for stores, merchandising, and shoppers across channels.",
    challenges: [
      "Inventory, price, and customer data disagree by channel.",
      "In-store tools slow associates down.",
      "Promotions and ops run on disconnected systems.",
    ],
    howWeHelp: [
      "Commerce, inventory, and customer systems connected.",
      "Associate and back-office tools built around specific jobs.",
      "Analytics merchandising and fulfillment teams can act on.",
    ],
    relevantServices: ["api-integration", "web-development", "data-engineering", "mobile-app-development"],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    summary:
      "Storefronts and back-office systems that keep orders accurate after checkout.",
    challenges: [
      "Site changes are slow when catalog or UX needs to move fast.",
      "Orders, inventory, and support tools fall out of sync.",
      "The commerce stack was not built to grow with the business.",
    ],
    howWeHelp: [
      "Storefronts and account areas built for speed.",
      "Commerce platforms tied to ERP, OMS, and service tools.",
      "Catalog, search, and post-purchase flows that scale.",
    ],
    relevantServices: ["web-development", "api-integration", "cloud", "product-engineering"],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    summary:
      "Plant software, PLC and SCADA support, and OT data for production and supply chain teams.",
    challenges: [
      "Shop-floor and planning data stuck in silos.",
      "Quality and production reports assembled by hand.",
      "Suppliers and work orders tracked in email.",
      "Line issues often need someone at the cabinet on site.",
    ],
    howWeHelp: [
      "Apps for planning, quality, and fulfillment.",
      "ERP, MES-adjacent systems, and supplier portals connected.",
      "Pipelines that surface production performance in one place.",
      "Secure remote access to PLC and SCADA with controlled OT changes.",
    ],
    relevantServices: ["industrial-automation", "enterprise-applications", "data-engineering", "automation"],
  },
  {
    slug: "logistics",
    title: "Logistics",
    summary:
      "Tracking, planning, and execution tools for moving goods and handling exceptions.",
    challenges: [
      "Status updates arrive late or in incompatible formats.",
      "Exceptions get managed in inboxes.",
      "Customers and partners want visibility the current stack cannot provide.",
    ],
    howWeHelp: [
      "Tracking, exception, and partner-facing applications.",
      "Carriers, warehouses, and order systems wired together.",
      "Metrics that surface delays before they become crises.",
    ],
    relevantServices: ["software-development", "api-integration", "data-engineering", "mobile-app-development"],
  },
  {
    slug: "supply-chain",
    title: "Supply Chain",
    summary:
      "Planning, supplier, and inventory systems that reduce surprises and speed decisions.",
    challenges: [
      "Demand, inventory, and supplier numbers take too long to reconcile.",
      "Planning lives in spreadsheets; systems stay brittle.",
      "Suppliers and logistics partners lack a shared view.",
    ],
    howWeHelp: [
      "Shared data models across planning and execution.",
      "Supplier and inventory apps with clear workflows.",
      "Analytics planners can use without exporting everything.",
    ],
    relevantServices: ["data-engineering", "enterprise-applications", "artificial-intelligence", "api-integration"],
  },
  {
    slug: "education",
    title: "Education",
    summary:
      "Platforms and integrations for schools and education businesses serving learners and staff.",
    challenges: [
      "Student, content, and ops data do not line up.",
      "Digital experiences feel dated to learners and faculty.",
      "Reports pulled manually from too many sources.",
    ],
    howWeHelp: [
      "Learner and administrator experiences with clear paths.",
      "SIS, CRM, content, and finance connected where it helps.",
      "Reporting academic and operational leaders can trust.",
    ],
    relevantServices: ["web-development", "product-engineering", "api-integration", "data-engineering"],
  },
  {
    slug: "technology",
    title: "Technology",
    summary:
      "Product engineering and platform work for software companies and tech-led businesses.",
    challenges: [
      "Roadmap ahead of what the team can ship.",
      "An MVP that needs better architecture, testing, and cloud ops.",
      "Need a partner to own a product surface end to end.",
    ],
    howWeHelp: [
      "Product engineers embedded with founders or internal leads.",
      "Stronger architecture, quality practices, and cloud operations.",
      "New capabilities shipped with a clear handover.",
    ],
    relevantServices: ["product-engineering", "software-development", "devops", "quality-engineering"],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    summary:
      "Delivery, knowledge, and internal ops tools for firms that sell expertise.",
    challenges: [
      "Staffing, utilization, and project data spread across tools.",
      "Know-how lives with individuals, not in searchable systems.",
      "Client portals and proposals below the quality of the work.",
    ],
    howWeHelp: [
      "Delivery and resourcing apps aligned to how the firm works.",
      "Knowledge and proposal tools with retrieval when it helps.",
      "Client-facing digital experiences that match the firm's standards.",
    ],
    relevantServices: ["enterprise-applications", "generative-ai", "web-development", "automation"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    summary:
      "Portals and ops tools for owners, operators, and teams managing assets and deals.",
    challenges: [
      "Property, tenant, and transaction data in separate systems.",
      "Leadership and investor reports built by hand.",
      "Tenants and buyers passed through too many handoffs.",
    ],
    howWeHelp: [
      "Property, CRM, and financial systems integrated.",
      "Portals for staff, tenants, and occupants.",
      "Reporting models leadership can reuse each cycle.",
    ],
    relevantServices: ["web-development", "data-engineering", "enterprise-applications", "api-integration"],
  },
  {
    slug: "energy",
    title: "Energy",
    summary:
      "Ops software, data platforms, and app modernization for energy and industrial operators.",
    challenges: [
      "Field and plant data exists but is hard to use.",
      "Field crews and back office still pass documents back and forth.",
      "Aging apps run workflows the business depends on.",
    ],
    howWeHelp: [
      "Line-of-business apps updated in phases.",
      "Data pipelines for ops and performance reporting.",
      "Field and ops tools—mobile where crews need them.",
    ],
    relevantServices: ["industrial-automation", "application-modernization", "data-engineering", "cybersecurity"],
  },
  {
    slug: "media-entertainment",
    title: "Media & Entertainment",
    summary:
      "Products and platforms for companies that create, distribute, or monetize content.",
    challenges: [
      "Content, rights, and audience data in conflicting shapes.",
      "Products must ship as fast as the market moves.",
      "Personalization limited by fragmented data.",
    ],
    howWeHelp: [
      "Audience- and creator-facing products.",
      "Content, commerce, and analytics stacks integrated.",
      "Data foundations product and revenue teams can build on.",
    ],
    relevantServices: ["product-engineering", "web-development", "data-engineering", "cloud"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}