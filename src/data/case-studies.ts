export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  excerpt: string;
  challenge: string;
  situation: string;
  approach: string[];
  technology: string[];
  implementation: string[];
  outcome: string;
  visualization: { from: string; to: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "enterprise-data-modernization",
    title: "Enterprise Data Modernization",
    industry: "Financial Services",
    excerpt:
      "Replaced a fragmented reporting estate with a governed warehouse and shared metrics leadership can trust.",
    challenge:
      "Leadership received different answers to the same operational questions depending on which team produced the report. Month-end required a collection of manual extracts.",
    situation:
      "Finance, operations, and product each maintained their own spreadsheets on top of CRM, billing, and an aging warehouse. There was no shared definition for customer, revenue, or active account.",
    approach: [
      "Inventory sources, owners, and the decisions the data needed to support.",
      "Define a small set of shared business terms before adding more pipelines.",
      "Implement a warehouse model and incremental ELT for the highest-value subjects.",
      "Replace the most fragile manual reports first so trust could be earned in production.",
    ],
    technology: ["dbt", "warehouse platform", "ELT connectors", "BI layer", "orchestration"],
    implementation: [
      "Stood up environments and access patterns with explicit ownership.",
      "Built subject-area models for customers, revenue, and operations.",
      "Added data tests at the points where previous reports had disagreed.",
      "Documented the model so analysts could extend it without a separate extract.",
    ],
    outcome:
      "Month-end reconciliations dropped. Reporting cycles shortened. Teams work from one set of shared metrics, with a warehouse ready for later AI work.",
    visualization: [
      { from: "CRM / Billing / Ops systems", to: "Ingestion & quality checks" },
      { from: "Ingestion & quality checks", to: "Governed warehouse models" },
      { from: "Governed warehouse models", to: "Shared metrics & BI" },
    ],
  },
  {
    slug: "ai-knowledge-assistant",
    title: "AI Knowledge Assistant",
    industry: "Professional Services",
    excerpt:
      "Shipped an internal assistant that answers from approved knowledge, with citations, inside the tools people already use.",
    challenge:
      "Practitioners spent too long searching policies, prior work, and methodology documents spread across drives and chat threads.",
    situation:
      "The firm had substantial written knowledge and no reliable way to retrieve it in the flow of client work. A generic assistant was being used informally and could not cite internal sources.",
    approach: [
      "Select a single workflow — proposal and methodology questions — with a quality bar.",
      "Prepare an approved corpus and a retrieval strategy with access boundaries.",
      "Build a RAG assistant that cites sources and refuses when evidence is weak.",
      "Place the assistant inside an existing internal tool rather than a separate destination.",
    ],
    technology: ["LLM API", "vector retrieval", "document pipeline", "internal web app", "evaluation set"],
    implementation: [
      "Classified documents and removed sources that should not be searchable.",
      "Implemented chunking, retrieval, and answer evaluation against real questions.",
      "Added audit logging for prompts and cited documents.",
      "Trained a small champion group before a wider rollout.",
    ],
    outcome:
      "Practitioners find approved answers faster. Responses come with sources. Informal, unsourced AI use dropped once the assistant lived in the daily workflow.",
    visualization: [
      { from: "Approved knowledge corpus", to: "Retrieval & ranking" },
      { from: "Retrieval & ranking", to: "Grounded generation" },
      { from: "Grounded generation", to: "Cited answer in existing workflow" },
    ],
  },
  {
    slug: "legacy-application-modernization",
    title: "Legacy Application Modernization",
    industry: "Insurance",
    excerpt:
      "Modernized a critical desktop workflow in stages so operators kept working while new channels came online.",
    challenge:
      "A line-of-business application still ran a core servicing process, but only a few people could change it, and new channels could not integrate cleanly.",
    situation:
      "The system was stable enough that a rewrite felt reckless, and fragile enough that every change was a risk. Adjacent teams had built workarounds in spreadsheets and email.",
    approach: [
      "Map the real process, including exceptions the software did not formally support.",
      "Extract APIs around the capabilities that new channels needed first.",
      "Rebuild the highest-friction user journeys on a modern web client.",
      "Run old and new paths in parallel until operators trusted the replacement.",
    ],
    technology: [".NET / Java legacy core", "API layer", "React", "PostgreSQL", "CI/CD"],
    implementation: [
      "Introduced an anti-corruption layer rather than rewriting the core on day one.",
      "Delivered the first web journeys to the team that felt the pain most.",
      "Automated regression around the behaviors operators could not afford to lose.",
      "Retired spreadsheet workarounds as each workflow landed in the new application.",
    ],
    outcome:
      "Change became safer. Desktop clients have a clear retirement path. New channels integrate through APIs instead of file drops.",
    visualization: [
      { from: "Legacy core", to: "API & coexistence layer" },
      { from: "API & coexistence layer", to: "Modern web journeys" },
      { from: "Modern web journeys", to: "Channels & reporting" },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
