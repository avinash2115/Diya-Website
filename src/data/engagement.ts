export const lifecycleSteps = [
  {
    title: "Discover",
    icon: "search",
    description:
      "Map the users, systems, and constraints. Agree on what “done” looks like in day-to-day work.",
  },
  {
    title: "Strategize",
    icon: "target",
    description:
      "Pick the architecture and a delivery plan you can fund, staff, and adjust as you learn.",
  },
  {
    title: "Design",
    icon: "pen-tool",
    description:
      "Define the experience, interfaces, and technical specs the build team will follow.",
  },
  {
    title: "Build",
    icon: "code",
    description:
      "Ship working software in reviewable increments, with tests and security built in.",
  },
  {
    title: "Integrate",
    icon: "puzzle",
    description:
      "Connect the new work to APIs, data platforms, cloud, and the systems already in place.",
  },
  {
    title: "Deploy",
    icon: "rocket",
    description:
      "Set up CI/CD, environments, monitoring, and access so releases become routine.",
  },
  {
    title: "Optimize",
    icon: "trending-up",
    description:
      "Use performance, usage, and ops signals to improve what the first release taught you.",
  },
  {
    title: "Support",
    icon: "life-buoy",
    description:
      "Keep the system healthy after launch with maintenance, upgrades, and clear ownership.",
  },
] as const;

export const capabilityChain = [
  "Strategy",
  "Design",
  "Engineering",
  "Implementation",
  "Optimization",
  "Support",
] as const;

export const productLifecycle = [
  { title: "Idea", icon: "lightbulb" },
  { title: "Discovery", icon: "search" },
  { title: "Product Strategy", icon: "target" },
  { title: "UX/UI", icon: "pen-tool" },
  { title: "Architecture", icon: "boxes" },
  { title: "MVP", icon: "package" },
  { title: "Engineering", icon: "code" },
  { title: "Testing", icon: "check-circle" },
  { title: "Launch", icon: "rocket" },
  { title: "Scale", icon: "trending-up" },
] as const;

export const whyUs = [
  {
    title: "One team across the stack",
    description:
      "Strategy, design, engineering, data, cloud, AI, and support can stay with one delivery team.",
  },
  {
    title: "Start from the real problem",
    description:
      "We learn how the work gets done today, then choose tools and architecture to match.",
  },
  {
    title: "Built for the next team",
    description:
      "Clear boundaries, tests, and docs so people who were not in the first kickoff can still change the system.",
  },
  {
    title: "Room to grow",
    description:
      "Designs that can take more users, integrations, and features without a forced rewrite.",
  },
  {
    title: "Flexible ways to engage",
    description:
      "Fixed projects, dedicated squads, consulting, product pods, or managed support — pick what fits.",
  },
  {
    title: "Still useful after launch",
    description:
      "We stay for operations, improvements, and deciding what to build next.",
  },
] as const;

export const engagementModels = [
  {
    title: "Project-based",
    description:
      "Fixed outcome and scope. Best when you know the problem and want us to deliver it.",
  },
  {
    title: "Dedicated engineering team",
    description:
      "A named squad on your roadmap. We run delivery practices and engineering quality.",
  },
  {
    title: "Consulting",
    description:
      "Architecture, roadmap, and decision support before or during a larger program.",
  },
  {
    title: "Product engineering",
    description:
      "Discovery through launch for a new product, or a major update to an existing one.",
  },
  {
    title: "Managed technical services",
    description:
      "Ongoing maintenance, monitoring, and improvements after go-live.",
  },
  {
    title: "Long-term technology partnership",
    description:
      "Several workstreams over time — products, platforms, and modernization with shared context.",
  },
] as const;

export const aboutValues = [
  {
    title: "Say the hard thing early",
    description:
      "You get a clear recommendation and the reason behind it, including trade-offs.",
  },
  {
    title: "Business first, then stack",
    description:
      "Tool choices follow the users, the process, and the team that will run the result.",
  },
  {
    title: "Own the outcome",
    description:
      "We prefer work where we are responsible for a working system, not only activity reports.",
  },
  {
    title: "Build to hand over",
    description:
      "Docs, tests, and runbooks are part of delivery. If only we can change it, it is unfinished.",
  },
  {
    title: "Quality by default",
    description:
      "Reliability, accessibility, and security are planned in — not patched on at the end.",
  },
  {
    title: "Clear status updates",
    description:
      "Updates focus on risks, choices, and the next increment you can review.",
  },
] as const;

export const generalFaqs = [
  {
    question: "What types of technology projects do you handle?",
    answer:
      "Custom software, products, data platforms, AI, cloud and DevOps, industrial automation, integrations, modernization, design, and ongoing support. If it is business or plant technology you need built or run, we can talk.",
  },
  {
    question: "Can you work with an existing engineering team?",
    answer:
      "Yes. We can lead a workstream, sit beside your team, or provide a dedicated pod that reports to your product or engineering lead.",
  },
  {
    question: "Can you modernize legacy applications?",
    answer:
      "Yes. We assess the system first, then encapsulate, integrate, re-platform, or rebuild a bounded piece. A full rewrite is not the default.",
  },
  {
    question: "Can you build a product from scratch?",
    answer:
      "Yes. We cover discovery, strategy, design, architecture, MVP, launch, and continued iteration.",
  },
  {
    question: "Do you provide ongoing technical support?",
    answer:
      "Yes. Managed services cover maintenance, monitoring, enhancements, and a steady operating cadence after go-live.",
  },
  {
    question: "Can you integrate existing enterprise systems?",
    answer:
      "Yes. We connect CRM, finance, operations, custom apps, and data platforms so teams stop reconciling records by hand.",
  },
  {
    question: "Can you help with AI implementation?",
    answer:
      "Yes. We pick use cases with you, prepare the data, and put ML or generative AI into real workflows — including assistants and RAG systems.",
  },
  {
    question: "Do you provide cloud migration services?",
    answer:
      "Yes. We work on AWS, Microsoft Azure, and Google Cloud for architecture, migration, modernization, and day-two operations.",
  },
  {
    question: "Can you support industrial plants remotely?",
    answer:
      "Yes. We support PLC and SCADA with outbound plant data and gated engineering access. Controllers stay off the public internet; the line keeps running if the WAN drops.",
  },
  {
    question: "How does the engagement process work?",
    answer:
      "We start with a conversation, send a scoped proposal, then discover and deliver in reviewable increments. Consulting-only work is available when you need advice before a build.",
  },
];
