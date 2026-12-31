export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type MegaGroup = {
  title: string;
  items: NavLink[];
};

export const serviceMegaGroups: MegaGroup[] = [
  {
    title: "Development",
    items: [
      {
        label: "Software Development",
        href: "/services/software-development",
        description: "Custom apps built for real production load.",
      },
      {
        label: "Web Development",
        href: "/services/web-development",
        description: "Modern web platforms and customer-facing systems.",
      },
      {
        label: "Mobile Development",
        href: "/services/mobile-app-development",
        description: "iOS, Android, and cross-platform apps.",
      },
      {
        label: "Enterprise Applications",
        href: "/services/enterprise-applications",
        description: "Internal tools for complex day-to-day work.",
      },
    ],
  },
  {
    title: "AI & Data",
    items: [
      {
        label: "AI & Machine Learning",
        href: "/services/artificial-intelligence",
        description: "AI wired into workflows teams already run.",
      },
      {
        label: "Generative AI",
        href: "/services/generative-ai",
        description: "LLM apps, assistants, and RAG.",
      },
      {
        label: "Data Engineering",
        href: "/services/data-engineering",
        description: "Pipelines and platforms for reliable data.",
      },
      {
        label: "Data Analytics",
        href: "/services/data-engineering",
        description: "Models and reports people actually use.",
      },
    ],
  },
  {
    title: "Cloud & Infrastructure",
    items: [
      {
        label: "Cloud Solutions",
        href: "/services/cloud",
        description: "Design, migration, and run in the cloud.",
      },
      {
        label: "DevOps",
        href: "/services/devops",
        description: "CI/CD, automation, and deploy confidence.",
      },
      {
        label: "Application Modernization",
        href: "/services/application-modernization",
        description: "Legacy apps refactored for easier change.",
      },
    ],
  },
  {
    title: "Industrial & OT",
    items: [
      {
        label: "Industrial Automation",
        href: "/services/industrial-automation",
        description: "Full plant automation and remote support programs.",
      },
      {
        label: "PLC Programming",
        href: "/services/plc-programming",
        description: "PLC/PAC logic, sequences, and commissioning.",
      },
      {
        label: "SCADA & HMI",
        href: "/services/scada-hmi",
        description: "Operator screens, alarms, and supervision.",
      },
      {
        label: "Control Engineering",
        href: "/services/control-engineering",
        description: "Narratives, interlocks, and control design.",
      },
      {
        label: "OT Networking",
        href: "/services/ot-networking",
        description: "Plant networks and gated remote access.",
      },
      {
        label: "Panel & Commissioning",
        href: "/services/panel-commissioning",
        description: "I/O checkout and site bring-up support.",
      },
    ],
  },
  {
    title: "Product & Design",
    items: [
      {
        label: "Product Strategy",
        href: "/services/product-engineering",
        description: "Roadmaps tied to users and what you can ship.",
      },
      {
        label: "Product Design",
        href: "/services/product-design",
        description: "Experience, interface, and interaction design.",
      },
      {
        label: "UX / UI",
        href: "/services/product-design",
        description: "Clear interfaces for complex products and tools.",
      },
      {
        label: "Product Engineering",
        href: "/services/product-engineering",
        description: "From concept through MVP to scale.",
      },
    ],
  },
  {
    title: "Security & Support",
    items: [
      {
        label: "Cybersecurity",
        href: "/services/cybersecurity",
        description: "Security design, reviews, and hardening.",
      },
      {
        label: "QA & Testing",
        href: "/services/quality-engineering",
        description: "Testing so releases stay dependable.",
      },
      {
        label: "Managed IT",
        href: "/services/managed-it",
        description: "Day-to-day IT ops and support.",
      },
      {
        label: "Technical Support",
        href: "/services/managed-it",
        description: "Fixes, upkeep, and small improvements.",
      },
    ],
  },
];

export const solutionMegaGroups: MegaGroup[] = [
  {
    title: "Transformation",
    items: [
      {
        label: "Digital Transformation",
        href: "/solutions/digital-transformation",
        description: "Update how work runs, and the systems behind it.",
      },
      {
        label: "Enterprise Modernization",
        href: "/solutions/enterprise-modernization",
        description: "Replace or upgrade legacy applications.",
      },
      {
        label: "Cloud Transformation",
        href: "/solutions/cloud-transformation",
        description: "Move workloads to cloud and run them there.",
      },
      {
        label: "AI Transformation",
        href: "/solutions/ai-transformation",
        description: "Find, build, and wire in practical AI.",
      },
    ],
  },
  {
    title: "Build & Connect",
    items: [
      {
        label: "Product Development",
        href: "/solutions/product-development",
        description: "Idea to shippable product.",
      },
      {
        label: "Data Transformation",
        href: "/solutions/data-transformation",
        description: "Data you can trust, access, and govern.",
      },
      {
        label: "Business Automation",
        href: "/solutions/business-automation",
        description: "Automate repetitive ops work.",
      },
      {
        label: "Application Integration",
        href: "/solutions/application-integration",
        description: "Connect systems, APIs, and enterprise data.",
      },
      {
        label: "Remote Plant Operations",
        href: "/solutions/industrial-remote-operations",
        description: "Monitor plants from the office; controlled OT changes.",
      },
    ],
  },
];

export const primaryNav = [
  { label: "Services", href: "/services", mega: "services" as const },
  { label: "Solutions", href: "/solutions", mega: "solutions" as const },
  { label: "Industries", href: "/industries" },
  { label: "Technology", href: "/technology" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "Software Engineering", href: "/services/software-development" },
    { label: "AI & Data", href: "/services/artificial-intelligence" },
    { label: "Cloud", href: "/services/cloud" },
    { label: "PLC Programming", href: "/services/plc-programming" },
    { label: "SCADA & HMI", href: "/services/scada-hmi" },
    { label: "Control Engineering", href: "/services/control-engineering" },
    { label: "Industrial Automation", href: "/services/industrial-automation" },
  ],
  solutions: [
    { label: "Digital Transformation", href: "/solutions/digital-transformation" },
    { label: "Data Transformation", href: "/solutions/data-transformation" },
    { label: "AI Transformation", href: "/solutions/ai-transformation" },
    { label: "Remote Plant Operations", href: "/solutions/industrial-remote-operations" },
  ],
  resources: [
    { label: "Case Studies", href: "/case-studies" },
    { label: "Technology", href: "/technology" },
    { label: "Industries", href: "/industries" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
};
