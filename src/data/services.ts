export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  overview: string;
  challenges: string[];
  capabilities: string[];
  delivery: string[];
  technologies: string[];
  useCases: string[];
  engagement: string[];
  faqs: { question: string; answer: string }[];
};

export const serviceCategories = [
  "Software Engineering",
  "AI & Machine Learning",
  "Data & Analytics",
  "Cloud & DevOps",
  "Product Engineering",
  "UI/UX Design",
  "Cybersecurity",
  "Enterprise Solutions",
  "Integration & Automation",
  "Managed Technical Support",
] as const;

export const homepageServices = [
  {
    slug: "software-development",
    title: "Software Engineering",
    description:
      "Custom apps and platforms built to run reliably and change without a rewrite.",
  },
  {
    slug: "artificial-intelligence",
    title: "AI & Machine Learning",
    description:
      "Scoping, building, and supporting AI that ships inside real products.",
  },
  {
    slug: "data-engineering",
    title: "Data & Analytics",
    description:
      "Pipelines and reports backed by data your teams can explain and trust.",
  },
  {
    slug: "cloud",
    title: "Cloud & DevOps",
    description:
      "Cloud migration, environments, and CI/CD tuned for day-to-day operations.",
  },
  {
    slug: "product-engineering",
    title: "Product Engineering",
    description:
      "One team for strategy, design, build, and the releases that follow launch.",
  },
  {
    slug: "product-design",
    title: "UI/UX Design",
    description:
      "Interfaces that stay clear when the domain is complicated.",
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    description:
      "Reviews and hardening woven through architecture and delivery.",
  },
  {
    slug: "enterprise-applications",
    title: "Enterprise Solutions",
    description:
      "Line-of-business software aligned with how your teams actually work.",
  },
  {
    slug: "api-integration",
    title: "Integration & Automation",
    description:
      "Connect systems so records sync and people stop retyping the same data.",
  },
  {
    slug: "plc-programming",
    title: "PLC Programming",
    description:
      "PLC and PAC logic for lines and machines, documented for plant ownership.",
  },
  {
    slug: "industrial-automation",
    title: "Industrial Automation",
    description:
      "PLC, SCADA, OT data, and secure remote support without exposing controllers.",
  },
  {
    slug: "managed-it",
    title: "Managed Technical Support",
    description:
      "After launch: monitoring, fixes, small improvements, and people who know the system.",
  },
] as const;

export const services: Service[] = [
  {
    slug: "software-development",
    title: "Software Development",
    shortTitle: "Software Development",
    category: "Development",
    summary:
      "Custom software shaped around your processes and built for long-term ownership.",
    overview:
      "Diya Softac designs and ships software for teams that need a dependable system, not a demo. We build greenfield products, internal platforms, customer portals, and extensions around ERP, CRM, and industry packages. Architecture, documentation, and handover are part of the job so your team can maintain what we deliver.",
    challenges: [
      "Off-the-shelf tools no longer match how the business runs.",
      "A promising prototype stuck before a real release.",
      "Every change is expensive because structure and boundaries were never documented.",
      "You need a partner who can own a full workstream with your stakeholders.",
    ],
    capabilities: [
      "Custom web and backend application development",
      "Domain modeling and service architecture",
      "API design and application integration",
      "Legacy system replacement or coexistence",
      "Quality engineering and release readiness",
      "Documentation and knowledge transfer",
    ],
    delivery: [
      "Clarify business outcomes, users, constraints, and success measures.",
      "Define architecture, scope, and a phased delivery plan.",
      "Build in increments you can review, test, and release.",
      "Harden for production: security, observability, and clear ownership.",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "Java",
      ".NET",
      "Go",
      "PostgreSQL",
      "REST",
      "GraphQL",
    ],
    useCases: [
      "Customer or partner portals",
      "Internal operations platforms",
      "Workflow and case-management systems",
      "Multi-tenant SaaS products",
    ],
    engagement: [
      "Project-based delivery for a defined outcome",
      "Dedicated engineering team embedded with your stakeholders",
      "Advisory support for architecture and delivery decisions",
    ],
    faqs: [
      {
        question: "Do you only build new software, or can you work on existing systems?",
        answer:
          "Both. We regularly extend, stabilize, and modernize existing applications when a full rewrite is not the right first move.",
      },
      {
        question: "Can you work with our internal engineering team?",
        answer:
          "Yes. Engagements can be led by Diya Softac, shared with your team, or structured as a dedicated pod that reports into your product or engineering leadership.",
      },
    ],
  },
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Development",
    category: "Development",
    summary:
      "Fast, clear web apps and sites for customers, partners, and internal users.",
    overview:
      "We build websites and web applications with a clear job: attract customers, support self-service, run operations, or explain a complex offer. Design, frontend, backend, content structure, and hosting details are handled together so pages stay quick and easy to update.",
    challenges: [
      "The public site looks dated next to the product you sell.",
      "Apps are slow, break often, or need developers for small edits.",
      "Marketing, product, and engineering each maintain their own stack.",
      "You need login, roles, dashboards, or partner portals in the browser.",
    ],
    capabilities: [
      "Marketing and product websites",
      "Authenticated web applications and portals",
      "Design systems and component libraries",
      "Performance, accessibility, and SEO foundations",
      "Headless and composable content architectures",
      "Analytics-ready instrumentation",
    ],
    delivery: [
      "Map audiences, journeys, and the jobs the web property must perform.",
      "Establish information architecture, design language, and technical approach.",
      "Implement pages, application flows, and integrations in prioritized releases.",
      "Tune performance, accessibility, and publishing workflows before handover.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "GraphQL", "REST"],
    useCases: [
      "Enterprise marketing sites",
      "Client and partner portals",
      "Product documentation and resource hubs",
      "Internal tools delivered through the browser",
    ],
    engagement: [
      "Full website or web application delivery",
      "Modernization of an existing web stack",
      "Ongoing enhancement retainers after launch",
    ],
    faqs: [
      {
        question: "Can you rebuild a website without interrupting current operations?",
        answer:
          "Yes. We commonly run a parallel build, migrate content in stages, and cut over when the new experience is ready.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Development",
    category: "Development",
    summary:
      "Mobile apps shaped around real jobs in the field, on the floor, or for customers.",
    overview:
      "Diya Softac designs and builds mobile apps for customers, field staff, and internal teams. We help you pick native, cross-platform, or web-first, then ship UX, APIs, and store releases so the app stays current after v1.",
    challenges: [
      "You need a mobile channel without an open-ended build.",
      "Field teams still rely on paper or desktop-only tools.",
      "An existing app fails store rules or feels abandoned.",
      "Unclear trade-offs between native, cross-platform, and mobile web.",
    ],
    capabilities: [
      "iOS and Android product development",
      "React Native and Flutter delivery",
      "Mobile UX for consumer and operational apps",
      "API and backend support for mobile clients",
      "Release, store, and version management support",
      "Offline-aware and device-capability features where required",
    ],
    delivery: [
      "Define users, jobs-to-be-done, and the minimum useful first release.",
      "Select architecture and platform strategy with clear trade-offs.",
      "Design and build the product in reviewable increments.",
      "Support store submission, monitoring, and subsequent releases.",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "TypeScript", "Node.js", "Firebase"],
    useCases: [
      "Customer mobile products",
      "Field service and inspection apps",
      "Internal workforce applications",
      "Companion apps for existing platforms",
    ],
    engagement: [
      "MVP through launch",
      "Rebuild or modernization of an existing app",
      "Continued product engineering after release",
    ],
    faqs: [
      {
        question: "Do you recommend native or cross-platform?",
        answer:
          "It depends on the product, your team, and device needs. We pick based on user workflows, performance, and how you plan to maintain the app over time.",
      },
    ],
  },
  {
    slug: "artificial-intelligence",
    title: "AI & Machine Learning",
    shortTitle: "AI & ML",
    category: "AI & Data",
    summary:
      "Machine learning and AI tied to a business decision and a system you can run.",
    overview:
      "Teams come to us with a workflow or metric they want to improve. We map data sources, build and evaluate models, wire them into the apps people already use, and document how to monitor and update them. Work covers classical ML, forecasting, and LLM features where they add value.",
    challenges: [
      "Leadership wants AI but the use case and data story are fuzzy.",
      "Pilots never left the notebook or sandbox.",
      "Models live in a repo while users stay in another product.",
      "No shared plan for data quality, evaluation, or who runs the system.",
    ],
    capabilities: [
      "AI opportunity assessment and use-case framing",
      "Machine learning model development and evaluation",
      "Predictive analytics and decision support",
      "LLM application design and integration",
      "ML operations and production monitoring practices",
      "Human-in-the-loop workflow design",
    ],
    delivery: [
      "Frame the decision or workflow AI is meant to improve.",
      "Assess data readiness, constraints, and evaluation criteria.",
      "Build a thin, testable implementation before expanding scope.",
      "Integrate, monitor, and document how the system should be operated.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "scikit-learn",
      "LangChain",
      "OpenAI API family",
      "Azure OpenAI",
      "Vertex AI",
      "MLflow",
    ],
    useCases: [
      "Forecasting and demand signals",
      "Document understanding",
      "Recommendation and ranking",
      "Operational decision support",
    ],
    engagement: [
      "Discovery and feasibility",
      "Pilot to production implementation",
      "Embedded AI engineering support",
    ],
    faqs: [
      {
        question: "Can you help if we are early and do not have a model yet?",
        answer:
          "Yes. Many engagements start with use-case selection, data assessment, and a narrowly scoped pilot before any production build.",
      },
      {
        question: "Do you implement AI inside existing products?",
        answer:
          "Frequently. Integrating a capable model into an existing application is often more valuable than creating a standalone AI tool.",
      },
    ],
  },
  {
    slug: "generative-ai",
    title: "Generative AI",
    shortTitle: "Generative AI",
    category: "AI & Data",
    summary:
      "Assistants and RAG built on your documents, rules, and access policies.",
    overview:
      "Useful generative AI sits inside a workflow and pulls from sources you control. Diya Softac builds assistants, search over policies, and drafting tools with evaluation, permissions, and logging from day one. We integrate major model APIs and keep the design flexible as models and vendors change.",
    challenges: [
      "Off-the-shelf chat cannot cite your internal material.",
      "People are unsure what data the tool can see or store.",
      "Demos look good but nobody defined quality checks or rollout.",
      "Experiments run in silos while staff work in existing tools.",
    ],
    capabilities: [
      "LLM application and assistant design",
      "Retrieval-augmented generation (RAG)",
      "Knowledge base preparation and chunking strategy",
      "Prompt, tool-use, and workflow orchestration",
      "Evaluation, guardrails, and access patterns",
      "Integration into existing products and enterprise tools",
    ],
    delivery: [
      "Identify a workflow with a measurable quality bar.",
      "Prepare source content and retrieval strategy.",
      "Build the assistant or generation workflow with evaluation loops.",
      "Integrate, observe, and refine against real user questions.",
    ],
    technologies: [
      "Python",
      "LangChain",
      "LlamaIndex",
      "vector databases",
      "OpenAI",
      "Anthropic",
      "Azure OpenAI",
      "AWS Bedrock",
    ],
    useCases: [
      "Internal knowledge assistants",
      "Customer support copilots",
      "Document drafting and review workflows",
      "Search over policies, contracts, or product knowledge",
    ],
    engagement: [
      "Use-case workshop and architecture",
      "Pilot RAG or assistant implementation",
      "Production hardening and iteration",
    ],
    faqs: [
      {
        question: "Will you lock us into a single model vendor?",
        answer:
          "We design around the use case and can work with major model providers. Vendor choice follows the architecture, not a habit.",
      },
    ],
  },
  {
    slug: "data-engineering",
    title: "Data Engineering & Data Management",
    shortTitle: "Data Engineering",
    category: "AI & Data",
    summary:
      "Pipelines, warehouses, and governance so teams share one version of the numbers.",
    overview:
      "Reporting, operations, and AI all need the same trustworthy inputs. We design ingestion, modeling, and access for warehouses, lakes, and lakehouses, plus the routines that keep data fresh and documented. The aim is a platform analysts and engineers can extend without starting over each quarter.",
    challenges: [
      "Finance and operations quote different figures for the same KPI.",
      "Critical reports still depend on manual exports and Excel.",
      "SaaS, ERP, and plant systems do not feed a shared analytics layer.",
      "New analytics or AI work waits on missing or undocumented sources.",
    ],
    capabilities: [
      "Data platform and warehouse architecture",
      "ETL / ELT pipeline design",
      "Data lake and lakehouse implementations",
      "Dimensional and analytical modeling",
      "Data quality, cataloging, and governance practices",
      "Migration from legacy reporting stacks",
    ],
    delivery: [
      "Inventory sources, consumers, and the decisions data must support.",
      "Design target architecture and a phased migration path.",
      "Implement pipelines, models, and access patterns incrementally.",
      "Establish quality checks, documentation, and a steady refresh cadence.",
    ],
    technologies: [
      "dbt",
      "Snowflake",
      "BigQuery",
      "Redshift",
      "Databricks",
      "Airflow",
      "Fivetran",
      "PostgreSQL",
      "Spark",
    ],
    useCases: [
      "Executive and operational reporting",
      "Customer 360 foundations",
      "Regulatory and audit-ready data collections",
      "Analytics environments for product and finance teams",
    ],
    engagement: [
      "Platform assessment and roadmap",
      "Pipeline and warehouse implementation",
      "Ongoing data platform support",
    ],
    faqs: [
      {
        question: "Can you work with the data tools we already have?",
        answer:
          "Yes. We usually extend what you already run unless a new platform clearly fixes a gap you have today.",
      },
    ],
  },
  {
    slug: "cloud",
    title: "Cloud Solutions",
    shortTitle: "Cloud Solutions",
    category: "Cloud & Infrastructure",
    summary:
      "Architecture, migration, and modernization on AWS, Azure, and Google Cloud.",
    overview:
      "Moves to the cloud work when cost, security, networking, and runbooks are designed together. Diya Softac plans migrations, stands up landing zones, and modernizes apps where the payoff is clear. We work across AWS, Microsoft Azure, and Google Cloud and anchor advice in your workloads and team skills.",
    challenges: [
      "Legacy hosting slows releases and makes recovery painful.",
      "Lift-and-shift left you with the same problems in a new bill.",
      "Nobody clearly owns identity, network layout, or spend.",
      "New products need production-grade environments on day one.",
    ],
    capabilities: [
      "Cloud architecture and landing-zone design",
      "Workload assessment and migration planning",
      "Application and infrastructure modernization",
      "Identity, networking, and environment isolation",
      "Cost visibility and operational practices",
      "Multi-account and multi-environment structures",
    ],
    delivery: [
      "Assess current workloads, dependencies, and operating constraints.",
      "Define target architecture and a migration or build sequence.",
      "Implement environments, automation, and the first production path.",
      "Transfer operating knowledge and remaining modernization work.",
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Terraform", "Kubernetes", "Docker"],
    useCases: [
      "New product environments",
      "Data platform hosting",
      "Application migration",
      "Disaster-recovery and environment isolation",
    ],
    engagement: [
      "Architecture and roadmap",
      "Migration or greenfield implementation",
      "Managed cloud operations support",
    ],
    faqs: [
      {
        question: "Do you work with a single cloud provider?",
        answer:
          "We work with AWS, Microsoft Azure, and Google Cloud. Provider choice follows workload, existing investment, and operating preference.",
      },
    ],
  },
  {
    slug: "devops",
    title: "DevOps & Infrastructure",
    shortTitle: "DevOps",
    category: "Cloud & Infrastructure",
    summary:
      "Pipelines, infrastructure as code, and monitoring for steady releases.",
    overview:
      "Shipping breaks when deploy steps live in people's heads. We set up CI/CD, reproducible environments, and observability so teams ship on a schedule. Focus areas: automate repeat work, name owners, and alert on real failures.",
    challenges: [
      "Production pushes need late nights, downtime, or tribal knowledge.",
      "Staging never matches prod and cannot be rebuilt quickly.",
      "Little insight into errors, latency, or infrastructure health.",
      "Compliance rules slow releases but do not make them safer.",
    ],
    capabilities: [
      "CI/CD pipeline design",
      "Infrastructure as code",
      "Container platforms and orchestration",
      "Environment and release strategy",
      "Observability and incident-ready monitoring",
      "Secrets, access, and deployment hardening",
    ],
    delivery: [
      "Map the current delivery path and failure points.",
      "Design pipelines, environments, and infrastructure patterns.",
      "Implement automation and observability for priority systems.",
      "Document operating procedures and remaining improvements.",
    ],
    technologies: [
      "GitHub Actions",
      "GitLab CI",
      "Azure DevOps",
      "Terraform",
      "Kubernetes",
      "Docker",
      "Prometheus",
      "Grafana",
    ],
    useCases: [
      "Release automation for product teams",
      "Infrastructure rebuilds that can be reproduced",
      "Observability for production applications",
      "Platform foundations for multiple delivery teams",
    ],
    engagement: [
      "Delivery-path assessment",
      "Pipeline and infrastructure implementation",
      "Embedded platform engineering support",
    ],
    faqs: [
      {
        question: "Can you improve delivery without forcing a platform rewrite?",
        answer:
          "Usually yes. We start with the highest-friction parts of the path to production and only introduce new platforms when they remove a real constraint.",
      },
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    shortTitle: "Cybersecurity",
    category: "Security & Support",
    summary:
      "Threat modeling, hardening, and reviews built into how you ship software.",
    overview:
      "Security belongs in design and delivery, not a checkbox before go-live. Diya Softac reviews architecture and code, tightens identity and data paths, and aligns cloud and pipeline settings with your risk profile. Recommendations are practical and tied to systems you run today.",
    challenges: [
      "Apps ship without a threat model or structured review.",
      "Access rules grew ad hoc across tools and teams.",
      "New vendors and integrations add exposure nobody mapped.",
      "Executives want a plain-language view of technical risk.",
    ],
    capabilities: [
      "Secure architecture reviews",
      "Application and API security practices",
      "Identity and access design",
      "Cloud security posture improvements",
      "Secure SDLC and dependency hygiene",
      "Incident-readiness and logging recommendations",
    ],
    delivery: [
      "Establish scope, assets, and the decisions security must inform.",
      "Review architecture, code paths, and operating practices.",
      "Prioritize findings by business impact and exploitability.",
      "Support remediation and the controls that should persist after the engagement.",
    ],
    technologies: [
      "OIDC / OAuth",
      "SIEM integrations",
      "cloud security tooling",
      "SAST / DAST categories",
      "secrets management",
    ],
    useCases: [
      "Pre-launch application reviews",
      "Cloud environment hardening",
      "Identity modernization",
      "Vendor and integration risk reviews",
    ],
    engagement: [
      "Time-boxed architecture and application review",
      "Hardening workstream inside a delivery program",
      "Advisory support for security-minded engineering teams",
    ],
    faqs: [
      {
        question: "Do you sell a particular security product?",
        answer:
          "No. Recommendations are based on your environment and risk. We can work with tools you already operate.",
      },
    ],
  },
  {
    slug: "enterprise-applications",
    title: "Enterprise Application Development",
    shortTitle: "Enterprise Applications",
    category: "Development",
    summary:
      "Enterprise apps that follow real approvals, exceptions, and handoffs.",
    overview:
      "Good enterprise software mirrors how work actually happens. We model processes, roles, and data flows, then build apps that sit beside ERP, CRM, and industry packages when standard modules fall short.",
    challenges: [
      "Important work still runs through email, spreadsheets, or old LOB tools.",
      "ERP or CRM cannot represent the exceptions that matter.",
      "Departments keep separate records that never reconcile.",
      "Staff work around the system and hide operational risk.",
    ],
    capabilities: [
      "Line-of-business application design and development",
      "Workflow, case, and approval systems",
      "Role-based access and audit-friendly histories",
      "Integration with ERP, CRM, and data platforms",
      "Reporting surfaces for operations and leadership",
      "Change management support for rollout",
    ],
    delivery: [
      "Study the process as it is performed, including exceptions.",
      "Model the domain, roles, and system boundaries.",
      "Deliver usable increments to the people who run the process.",
      "Integrate, train, and stabilize before expanding scope.",
    ],
    technologies: ["Java", ".NET", "Node.js", "React", "PostgreSQL", "REST", "message queues"],
    useCases: [
      "Operations command centers",
      "Vendor and partner management systems",
      "Internal service platforms",
      "Industry-specific workflow applications",
    ],
    engagement: [
      "Discovery through first production release",
      "Modernization of an existing enterprise app",
      "Long-term product ownership with your operators",
    ],
    faqs: [
      {
        question: "Will you replace our ERP or CRM?",
        answer:
          "Only when that is the right move. More often we extend those platforms and remove the workarounds around them.",
      },
    ],
  },
  {
    slug: "api-integration",
    title: "API & System Integration",
    shortTitle: "API & Integration",
    category: "Integration & Automation",
    summary:
      "APIs and integrations that keep your applications in sync.",
    overview:
      "You already own the systems. We connect them with well-defined APIs, events, and sync jobs so records match and people stop copying fields by hand. Clear contracts and ownership make the next integration cheaper.",
    challenges: [
      "The same customer or order gets typed into multiple tools.",
      "One API change breaks a chain of custom scripts.",
      "Nobody owns interface docs, versions, or breaking changes.",
      "Partners depend on fragile file drops and manual fixes.",
    ],
    capabilities: [
      "API design and lifecycle practices",
      "System-to-system integration",
      "Event-driven and asynchronous patterns",
      "iPaaS and custom integration layers",
      "Partner and vendor interface programs",
      "Data synchronization and reconciliation",
    ],
    delivery: [
      "Map systems, owners, and the records that must stay consistent.",
      "Choose patterns: API, events, batch, or a combination.",
      "Implement, observe, and document each interface.",
      "Leave a catalog, owners, and runbooks your team can extend.",
    ],
    technologies: [
      "REST",
      "GraphQL",
      "gRPC",
      "Kafka",
      "RabbitMQ",
      "webhooks",
      "MuleSoft-class iPaaS",
    ],
    useCases: [
      "CRM and finance synchronization",
      "Partner API programs",
      "Event backbones for operational systems",
      "Legacy-to-modern coexistence",
    ],
    engagement: [
      "Integration architecture",
      "Implementation of priority interfaces",
      "Ongoing interface ownership",
    ],
    faqs: [
      {
        question: "Can you integrate systems without replacing them?",
        answer:
          "Yes. Coexistence is often the correct first architecture, especially when a core system still performs its primary job.",
      },
    ],
  },
  {
    slug: "automation",
    title: "Automation & RPA",
    shortTitle: "Automation",
    category: "Integration & Automation",
    summary:
      "Automate repeat steps while keeping the workflow visible and documented.",
    overview:
      "We map a process first, trim waste, then automate with APIs and orchestration. RPA is a fallback when no API exists. Every flow includes monitoring, exception handling, and docs so operators still know what the system does.",
    challenges: [
      "Skilled staff lose hours to copy-paste work.",
      "Handoffs between teams sit idle for days.",
      "Bots run with no owner, logs, or alert path.",
      "People changed how they work but the tools did not follow.",
    ],
    capabilities: [
      "Process discovery and opportunity sizing",
      "API-first workflow automation",
      "RPA where systems cannot be integrated directly",
      "Human-in-the-loop approvals",
      "Monitoring and exception handling",
      "Documentation and control of automated processes",
    ],
    delivery: [
      "Select processes with clear volume, rules, and value.",
      "Redesign the workflow before encoding it.",
      "Automate with observability and an exception path.",
      "Measure cycle time and remaining manual work.",
    ],
    technologies: [
      "workflow engines",
      "Power Automate-class tools",
      "UiPath-class RPA",
      "Python",
      "Node.js",
      "webhooks",
    ],
    useCases: [
      "Finance operations handoffs",
      "Onboarding and provisioning",
      "Claims or case intake",
      "Report assembly and distribution",
    ],
    engagement: [
      "Opportunity assessment",
      "Automation implementation",
      "Managed operations for critical bots and flows",
    ],
    faqs: [
      {
        question: "Do you always recommend RPA?",
        answer:
          "No. RPA is useful when an API is unavailable. If a system can be integrated properly, that is usually the more durable design.",
      },
    ],
  },
  {
    slug: "product-design",
    title: "UI/UX & Product Design",
    shortTitle: "Product Design",
    category: "Product & Design",
    summary:
      "UX and UI for products people must use under time pressure and real rules.",
    overview:
      "Design works alongside engineering at Diya Softac. We interview users, map journeys, and produce patterns and screens that fit regulated, industrial, and customer-facing domains. Deliverables are ready for build: flows, components, and specs teams can implement.",
    challenges: [
      "Features work but daily users struggle to finish tasks.",
      "Screens look and behave differently across modules.",
      "Stakeholders argue because there is no shared picture of the product.",
      "Internal tools treat operators as an afterthought.",
    ],
    capabilities: [
      "Product discovery and experience strategy",
      "User research and journey mapping",
      "Information architecture and interaction design",
      "UI systems and design-to-engineering handoff",
      "Usability review of existing products",
      "Accessible interface design",
    ],
    delivery: [
      "Understand users, jobs, and the constraints of the domain.",
      "Explore structure and flows before visual finish.",
      "Design a coherent system and the screens needed for the next release.",
      "Support engineering through implementation and review.",
    ],
    technologies: ["Figma", "design systems", "React", "accessibility standards"],
    useCases: [
      "New product UX",
      "Redesign of an existing application",
      "Design systems for multi-team products",
      "Operational console design",
    ],
    engagement: [
      "Discovery and product definition",
      "End-to-end design for a release",
      "Embedded product design support",
    ],
    faqs: [
      {
        question: "Do you design without also engineering the product?",
        answer:
          "We can. Many clients ask us to design and build together, which shortens the distance between intent and implementation.",
      },
    ],
  },
  {
    slug: "product-engineering",
    title: "Product Engineering",
    shortTitle: "Product Engineering",
    category: "Product & Design",
    summary:
      "Discovery through launch: strategy, design, architecture, and engineering in one team.",
    overview:
      "Product engineering at Diya Softac is for teams building a product, not a one-off feature. We run discovery, define the MVP, design UX, choose architecture, ship, instrument usage, and plan the next release. Founders, innovation labs, and business units use us when they want one partner for the full arc.",
    challenges: [
      "Strong idea, no in-house product squad to build it.",
      "MVP validated demand but code will not scale to the next stage.",
      "Separate vendors for design, dev, and cloud create gaps.",
      "Speed matters, but the first release cannot be throwaway code.",
    ],
    capabilities: [
      "Product discovery and strategy",
      "MVP definition and release planning",
      "Full-stack product engineering",
      "Design and engineering operating as one team",
      "Launch planning and instrumentation",
      "Post-launch iteration and scale work",
    ],
    delivery: [
      "Clarify the user, the offer, and the smallest product that can test it.",
      "Design the experience and the architecture together.",
      "Build, test, and launch with explicit quality bars.",
      "Use production learning to decide what to build next.",
    ],
    technologies: ["React", "Next.js", "Node.js", "Python", "PostgreSQL", "cloud-native stacks"],
    useCases: [
      "New digital products",
      "Internal products with external-quality expectations",
      "Rebuilds of successful but fragile MVPs",
      "Platform products for partners or customers",
    ],
    engagement: [
      "Discovery-to-MVP programs",
      "Dedicated product engineering teams",
      "Long-term product partnership",
    ],
    faqs: [
      {
        question: "Can you start from only a concept?",
        answer:
          "Yes. Discovery, product definition, and first architecture are part of what we deliver. You do not need those finished before we start.",
      },
    ],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    shortTitle: "IT Consulting",
    category: "Advisory",
    summary:
      "Straightforward advice on architecture, delivery, and where to invest next.",
    overview:
      "Before you fund a large program, you may need an outside technical read. Diya Softac documents current state, options, and a recommended path your team can execute. We can hand off the write-up or stay on to build the first pieces.",
    challenges: [
      "Every vendor pitch sounds like the only answer.",
      "Systems piled up over years without a coherent plan.",
      "Programs stall because scope and architecture were never agreed.",
      "You want an independent view before a big modernization or product bet.",
    ],
    capabilities: [
      "Technology strategy and roadmapping",
      "Architecture assessment",
      "Build-versus-buy analysis",
      "Delivery model and team structure advice",
      "Modernization planning",
      "Due diligence support for technology decisions",
    ],
    delivery: [
      "Establish the decision the engagement must support.",
      "Examine systems, teams, and constraints with enough depth to be specific.",
      "Recommend a target state and a practical sequence.",
      "Optionally remain as the delivery partner for the first workstreams.",
    ],
    technologies: ["architecture methods", "cloud platforms", "enterprise integration", "data platforms"],
    useCases: [
      "Pre-program architecture",
      "Portfolio rationalization",
      "Product technology strategy",
      "Post-acquisition technology review",
    ],
    engagement: [
      "Time-boxed advisory",
      "Fractional architecture leadership",
      "Advisory plus implementation",
    ],
    faqs: [
      {
        question: "Is consulting separate from delivery?",
        answer:
          "It can be. Some clients want a written recommendation only. Others ask us to implement so the plan is validated in working software.",
      },
    ],
  },
  {
    slug: "application-modernization",
    title: "Application Modernization",
    shortTitle: "Modernization",
    category: "Cloud & Infrastructure",
    summary:
      "A disciplined path from legacy applications to architectures your teams can change and operate.",
    overview:
      "Modernization is not automatically a rewrite. We assess the application, its users, and its constraints, then choose the right move: encapsulate, integrate, re-platform, or rebuild a bounded piece. The goal is to reduce risk and cost of change while keeping the business running.",
    challenges: [
      "Systems that only a few people understand.",
      "Technology that blocks hiring, security, or new product work.",
      "Previous modernization attempts that stopped at infrastructure.",
      "Fear of breaking a system that still runs a core process.",
    ],
    capabilities: [
      "Application portfolio assessment",
      "Strangler-fig and coexistence patterns",
      "Re-platforming and containerization",
      "Domain extraction and service decomposition",
      "Data migration and dual-run strategies",
      "UI and API replacement in stages",
    ],
    delivery: [
      "Understand the system's real users, failure modes, and value.",
      "Choose a modernization strategy with explicit risk trade-offs.",
      "Create a coexistence path so the business does not pause.",
      "Replace or retire pieces against a measured plan.",
    ],
    technologies: [
      ".NET",
      "Java",
      "Node.js",
      "containers",
      "message buses",
      "cloud target platforms",
    ],
    useCases: [
      "Monolith decomposition",
      "Desktop-to-web transitions",
      "Aging line-of-business systems",
      "Post-acquisition application rationalization",
    ],
    engagement: [
      "Assessment and roadmap",
      "First-slice modernization",
      "Multi-year modernization partnership",
    ],
    faqs: [
      {
        question: "Do you always recommend a rewrite?",
        answer:
          "No. A rewrite is sometimes justified, but we treat it as a last resort when encapsulation, integration, or incremental replacement will not meet the need.",
      },
    ],
  },
  {
    slug: "managed-it",
    title: "Managed IT & Technical Support",
    shortTitle: "Managed Support",
    category: "Security & Support",
    summary:
      "Support, maintenance, and small enhancements after go-live.",
    overview:
      "Shipping is the start of care and feeding. Diya Softac runs managed support for apps we built or take over through a structured handover. Work includes monitoring, incident response, dependency updates, and the steady stream of fixes and tweaks users request.",
    challenges: [
      "Production runs but nobody owns it day to day.",
      "Internal teams are buried in tickets and keep-the-lights-on work.",
      "The build vendor went quiet after launch.",
      "Improvements pile up with no scheduled release window.",
    ],
    capabilities: [
      "Application maintenance and enhancement",
      "Monitoring and operational support",
      "Dependency and security updates",
      "Environment and release operations",
      "User support escalation paths",
      "Continuous improvement backlogs",
    ],
    delivery: [
      "Establish service scope, severity model, and communication paths.",
      "Take operational ownership with documented runbooks.",
      "Run a regular improvement cadence alongside break-fix work.",
      "Report clearly on health, changes, and remaining risk.",
    ],
    technologies: ["application stacks we implement", "cloud environments", "observability tooling"],
    useCases: [
      "Post-launch product care",
      "Support for a modernized application",
      "Shared responsibility with an internal team",
      "Stabilization of an inherited system",
    ],
    engagement: [
      "Monthly managed service",
      "Named support team after a delivery program",
      "Stabilization then optimize",
    ],
    faqs: [
      {
        question: "Do you only support systems you built?",
        answer:
          "We prefer systems we built or modernized, but we can assume support after a structured discovery and handover when the stack is a fit.",
      },
    ],
  },
  {
    slug: "quality-engineering",
    title: "Quality Engineering & Testing",
    shortTitle: "Quality Engineering",
    category: "Security & Support",
    summary:
      "Test strategy and automation so releases are planned, not improvised.",
    overview:
      "Quality engineering matches tests to product risk. We define strategy, automate APIs and UI where it pays off, and wire checks into CI so defects surface early. Performance and regression work targets the flows that matter most.",
    challenges: [
      "Releases slip while people run manual test scripts.",
      "Users find bugs that should have failed in staging.",
      "Old automation flakes and nobody trusts the results.",
      "Teams disagree on what ready for release means.",
    ],
    capabilities: [
      "Test strategy and risk-based planning",
      "Automated UI and API testing",
      "Regression suites for ongoing products",
      "Performance and reliability testing",
      "CI-integrated quality gates",
      "Defect analysis and quality reporting",
    ],
    delivery: [
      "Identify the risks that testing must reduce.",
      "Design a pyramid of checks that the team will actually maintain.",
      "Implement automation in the delivery pipeline.",
      "Use results to improve the product and the process.",
    ],
    technologies: ["Playwright", "Cypress", "pytest", "JUnit", "k6", "Postman-class API testing"],
    useCases: [
      "Release confidence for customer products",
      "Regression protection during modernization",
      "API contract testing",
      "Performance checks before a major launch",
    ],
    engagement: [
      "Quality strategy",
      "Automation implementation",
      "Embedded quality engineers on a delivery team",
    ],
    faqs: [
      {
        question: "Do you only test at the end of a project?",
        answer:
          "No. Quality work is most useful when it starts with requirements and architecture, then continues through each increment.",
      },
    ],
  },
  {
    slug: "industrial-automation",
    title: "Industrial Automation",
    shortTitle: "Industrial Automation",
    category: "Industrial & OT",
    summary:
      "End-to-end plant automation programs: PLC, SCADA, OT data, and secure remote support without exposing controllers.",
    overview:
      "Diya Softac connects shop-floor systems to engineering teams in a way plants can support. PLCs, HMI, and safety stay local. Telemetry leaves through an OT DMZ. Engineers use MFA, a jump host, and recorded sessions to reach SCADA and programming stations. Logic downloads happen only after the plant approves the change. If WAN fails, production keeps running on local control.",
    challenges: [
      "Every alarm still means a flight to the line.",
      "No backups, versioning, or audit trail for PLC and SCADA changes.",
      "Historians hold data leadership cannot reach for decisions.",
      "Vendor VPNs and open ports expose equipment without a clear access policy.",
    ],
    capabilities: [
      "PLC and PAC engineering on major installed bases",
      "SCADA and HMI for supervision, alarms, and operator workflows",
      "Secure remote access: MFA, jump host, session recording, time-boxed roles",
      "OT data: OPC UA and MQTT out to cloud historians and plant dashboards",
      "MES-adjacent counts, downtime, and quality signals",
      "Change control, backups, and rollback for logic and visualization",
    ],
    delivery: [
      "Map the cell, the installed controllers, and who is allowed to write.",
      "Stand up outbound telemetry and a gated engineering path. PLCs are not placed on the public internet.",
      "Deliver monitoring, diagnostics, and approved changes in reviewable windows.",
      "Leave backups, access records, and a support rhythm the plant can own.",
    ],
    technologies: [
      "Siemens",
      "Rockwell Automation",
      "Schneider Electric",
      "Mitsubishi Electric",
      "Ignition",
      "MQTT",
      "OPC UA",
      "Node-RED",
      "Grafana",
      "AWS",
      "Microsoft Azure",
      "Cloudflare",
      "Tailscale",
    ],
    useCases: [
      "Multi-plant monitoring from a central engineering office",
      "Remote diagnostics and support without exposing controllers",
      "OT data into MES, ERP, and operations dashboards",
      "SCADA modernization with the existing PLC estate",
    ],
    engagement: [
      "Plant assessment and remote-access design",
      "PLC / SCADA delivery for a line or utility",
      "Ongoing remote operations support under change control",
    ],
    faqs: [
      {
        question: "Do you operate the line from the internet?",
        answer:
          "No. Safety and local control stay at the plant. Remote access is for monitoring, diagnostics, and approved changes through a jump host. We do not remotely start safety-critical equipment without local oversight.",
      },
      {
        question: "What happens if the network to the plant fails?",
        answer:
          "Production continues on local PLC and HMI. Telemetry buffers at the edge and resumes when the link returns. Engineering access is simply unavailable until the path is restored.",
      },
      {
        question: "Which PLC brands do you work with?",
        answer:
          "We work with what you already run: Siemens, Rockwell, Schneider, Mitsubishi, and similar PAC platforms, plus Ignition and vendor SCADA when that is the plant standard. We do not push a rip-and-replace without a business case.",
      },
    ],
  },
  {
    slug: "plc-programming",
    title: "PLC Programming",
    shortTitle: "PLC Programming",
    category: "Industrial & OT",
    summary:
      "PLC and PAC logic for lines, utilities, and machines — written, tested, and handed over so your plant can own it.",
    overview:
      "We program and modify PLC and PAC controllers for new cells, upgrades, and troubleshooting. Work covers I/O mapping, sequences, interlocks, alarms, and recipe or batch logic on the platforms you already run. Safety stays local. Changes are documented, backed up, and commissioned with your operators and maintenance team.",
    challenges: [
      "Logic lives in one engineer’s head with no reliable backup.",
      "A line change needs new sequences and interlocks under a tight shutdown window.",
      "Alarms fire constantly and operators have stopped trusting them.",
      "Vendor code is hard to extend when production needs shift.",
    ],
    capabilities: [
      "New PLC/PAC programs and structured modifications",
      "I/O, sequencing, interlocking, and alarm design",
      "Recipe, batch, and machine-state logic",
      "Simulation and bench testing before download",
      "On-site or gated remote commissioning under change control",
      "Backups, version notes, and operator handover",
    ],
    delivery: [
      "Confirm the installed base, I/O list, and safety boundaries.",
      "Design sequences and alarms with operations and maintenance.",
      "Build and test logic offline where possible, then commission in an approved window.",
      "Leave backups, comments, and a short runbook the plant can use.",
    ],
    technologies: [
      "Siemens",
      "Rockwell Automation",
      "Schneider Electric",
      "Mitsubishi Electric",
      "Codesys",
      "TIA Portal",
      "Studio 5000",
    ],
    useCases: [
      "New packaging or process cell PLC delivery",
      "Line speed or product-change sequence updates",
      "Alarm rationalization on an existing controller",
      "Takeover support when OEM logic needs plant-owned changes",
    ],
    engagement: [
      "PLC assessment and code review",
      "Program delivery for a machine, cell, or utility",
      "Ongoing PLC support under plant change control",
    ],
    faqs: [
      {
        question: "Do you rewrite everything in a new brand?",
        answer:
          "Only when there is a clear business case. We prefer to extend the platform you already run and document it so your team is not locked to one vendor engineer.",
      },
      {
        question: "Can you work during a short shutdown?",
        answer:
          "Yes. We prepare offline, stage downloads, and use an approved window with rollback ready. Production stays on local control if the change must be reversed.",
      },
    ],
  },
  {
    slug: "scada-hmi",
    title: "SCADA & HMI",
    shortTitle: "SCADA & HMI",
    category: "Industrial & OT",
    summary:
      "Operator screens, alarms, and supervisory control that match how the floor actually runs.",
    overview:
      "We design and deliver SCADA and HMI systems for supervision, alarming, and operator workflows. Screens stay clear under time pressure. Tags, trends, and permissions follow plant roles. We modernize aging HMI estates and connect supervisory layers to the PLC estate you already trust — without putting controllers on the public internet.",
    challenges: [
      "Operators fight cluttered screens and noisy alarms.",
      "HMI runtime is obsolete and hard to license or support.",
      "No common tag model across lines or plants.",
      "Supervisory data never reaches the people who need it for decisions.",
    ],
    capabilities: [
      "SCADA and HMI design for lines, utilities, and multi-plant views",
      "Alarm management and operator workflow design",
      "Tag standards, historians, and trend displays",
      "Role-based access for operators, engineers, and supervisors",
      "Migration from legacy HMI while PLCs stay in place",
      "Read-only dashboards fed from OT data paths",
    ],
    delivery: [
      "Map operator tasks, alarms that matter, and who needs which view.",
      "Define tags, screens, and security with the plant standard in mind.",
      "Build, fat-client or web HMI as required, and commission with operators.",
      "Train the floor and leave a maintainable project structure.",
    ],
    technologies: [
      "Ignition",
      "WinCC",
      "FactoryTalk View",
      "Wonderware",
      "Siemens",
      "Rockwell Automation",
      "OPC UA",
      "MQTT",
      "Grafana",
    ],
    useCases: [
      "New line HMI with clear start/stop and fault recovery",
      "Plant-wide SCADA for utilities and shared services",
      "Legacy HMI refresh on the existing PLC base",
      "Central overview for multiple cells without exposing controllers",
    ],
    engagement: [
      "HMI/SCADA assessment and UX review",
      "Supervisory system delivery for a line or plant",
      "Ongoing visualization and alarm support",
    ],
    faqs: [
      {
        question: "Will you replace our PLCs to modernize HMI?",
        answer:
          "Usually no. We keep the control layer stable and modernize the supervisory layer, using OPC UA or the plant’s existing drivers.",
      },
    ],
  },
  {
    slug: "control-engineering",
    title: "Control Engineering",
    shortTitle: "Control Engineering",
    category: "Industrial & OT",
    summary:
      "Control design for machines and processes — sequences, interlocks, PID, and safe operating modes.",
    overview:
      "Control engineering sits between the process and the software. We define how equipment should start, stop, hold, and recover; how interlocks protect people and product; and how loops and recipes behave under real plant conditions. Deliverables include control narratives, cause-and-effect, I/O design, and the PLC/SCADA work to implement them.",
    challenges: [
      "No written control narrative — only tribal knowledge on the floor.",
      "Interlocks are incomplete or bypassed during rush periods.",
      "Tuning and mode logic never matched the process after a changeover.",
      "Electrical, PLC, and process teams work from different drawings.",
    ],
    capabilities: [
      "Control narratives and cause-and-effect matrices",
      "I/O lists, motor and valve control strategies",
      "Sequence, interlock, and permissive design",
      "PID and basic advanced regulatory control where needed",
      "Mode management: auto, manual, maintenance, and safe stop",
      "Coordination with panel, instrumentation, and PLC delivery",
    ],
    delivery: [
      "Walk the process with operations and capture the real exceptions.",
      "Produce narratives, interlocks, and I/O that electrical and PLC teams can build from.",
      "Implement and commission with the same change discipline as PLC work.",
      "Leave drawings and descriptions the next shift can trust.",
    ],
    technologies: [
      "Siemens",
      "Rockwell Automation",
      "Schneider Electric",
      "Mitsubishi Electric",
      "Codesys",
      "OPC UA",
    ],
    useCases: [
      "New process unit control design before PLC coding",
      "Interlock review after an incident or near miss",
      "Recipe and mode redesign for multi-product lines",
      "Align electrical drawings with PLC and HMI behavior",
    ],
    engagement: [
      "Control design study and documentation pack",
      "Implementation with PLC and HMI delivery",
      "Periodic control and interlock review",
    ],
    faqs: [
      {
        question: "Is this only paperwork?",
        answer:
          "No. Narratives and matrices are the design. We also implement them in PLC and HMI, or work beside your controls team so the drawings match the running system.",
      },
    ],
  },
  {
    slug: "ot-networking",
    title: "OT Networking & Remote Access",
    shortTitle: "OT Networking",
    category: "Industrial & OT",
    summary:
      "Plant networks, OT DMZ, and gated engineering access — controllers stay off the public internet.",
    overview:
      "We design OT network segmentation, outbound plant data paths, and secure engineering access. Controllers and safety stay on the floor. Telemetry leaves through a controlled path. Engineers reach programming stations through MFA, a jump host, and recorded, time-boxed sessions — never by exposing a PLC to the open internet.",
    challenges: [
      "Flat plant networks and shared credentials.",
      "Vendor VPN tunnels with no expiry or recording.",
      "No clean path for OPC UA or MQTT out of the cell.",
      "Remote support either impossible or dangerously open.",
    ],
    capabilities: [
      "OT network zoning and DMZ design",
      "Outbound telemetry (OPC UA, MQTT) to historians and dashboards",
      "Jump hosts, MFA, and session recording for engineering access",
      "Time-boxed roles and approval for logic downloads",
      "Hardening guidance aligned with plant change control",
      "Failover so production continues if WAN drops",
    ],
    delivery: [
      "Assess current networking, remote paths, and who can write to controllers.",
      "Design zones, outbound data, and the engineering access path.",
      "Implement with IT/OT stakeholders and prove local control on WAN loss.",
      "Document access rules, monitoring, and the support rhythm.",
    ],
    technologies: [
      "OPC UA",
      "MQTT",
      "Cloudflare",
      "Tailscale",
      "AWS",
      "Microsoft Azure",
      "Siemens",
      "Rockwell Automation",
    ],
    useCases: [
      "Stand up remote diagnostics without exposing PLCs",
      "Segment a flat plant network before a SCADA upgrade",
      "Central engineering support for several sites",
      "Replace open vendor VPNs with gated, recorded access",
    ],
    engagement: [
      "OT network and remote-access assessment",
      "Design and implementation for one plant or a multi-site pattern",
      "Ongoing access review with plant IT/OT",
    ],
    faqs: [
      {
        question: "Will operators lose the line if the internet fails?",
        answer:
          "No. Local PLC and HMI keep running. Remote engineering and cloud dashboards pause until the path returns; production does not depend on WAN.",
      },
    ],
  },
  {
    slug: "panel-commissioning",
    title: "Panel & Commissioning Support",
    shortTitle: "Panel & Commissioning",
    category: "Industrial & OT",
    summary:
      "I/O checkout, panel bring-up, and site commissioning so control designs actually run on the floor.",
    overview:
      "We support control panel bring-up and site commissioning: point-to-point checks, I/O proving, dry runs, and supervised start-up with operations. The goal is a stable handoff — documented as-built notes, punch lists closed, and operators trained on the modes that matter.",
    challenges: [
      "Panel arrives but drawings and PLC tags do not match the field.",
      "Commissioning windows are short and poorly sequenced.",
      "Punch lists linger and ownership between vendor and plant is unclear.",
      "Operators were never walked through faults and recovery.",
    ],
    capabilities: [
      "I/O checkout and loop / point proving",
      "Panel power-up support with electrical partners",
      "Dry-run sequences and interlock verification",
      "Supervised start-up and fault injection with operations",
      "As-built markups and backup of final logic and HMI",
      "Operator and maintenance walkthroughs",
    ],
    delivery: [
      "Align drawings, tag lists, and the approved control narrative.",
      "Sequence checkout, dry run, and live run in the available window.",
      "Close punch items or park them with clear owners and dates.",
      "Hand over backups, as-builts, and a short operating note.",
    ],
    technologies: [
      "Siemens",
      "Rockwell Automation",
      "Schneider Electric",
      "Mitsubishi Electric",
      "Ignition",
      "OPC UA",
    ],
    useCases: [
      "New cell commissioning beside the OEM",
      "Brownfield I/O proving after a panel upgrade",
      "Shutdown window execution for a control change",
      "Recovery support when start-up stalls after installation",
    ],
    engagement: [
      "Commissioning lead for a defined window",
      "I/O and bring-up support with your electrical contractor",
      "Post-start-up stabilization and punch closure",
    ],
    faqs: [
      {
        question: "Do you build the panels yourselves?",
        answer:
          "We partner with panel builders and electrical contractors. Our focus is control prove-out, PLC/HMI behavior, and a clean commissioning handoff.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getServiceSlugs() {
  return services.map((service) => service.slug);
}
