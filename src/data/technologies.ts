export type TechnologyGroup = {
  name: string;
  items: string[];
};

export const technologyGroups: TechnologyGroup[] = [
  {
    name: "AI / ML",
    items: [
      "Python",
      "PyTorch",
      "scikit-learn",
      "LangChain",
      "LlamaIndex",
      "OpenAI API family",
      "Azure OpenAI",
      "AWS Bedrock",
      "Vertex AI",
      "MLflow",
    ],
  },
  {
    name: "Data",
    items: [
      "dbt",
      "Snowflake",
      "BigQuery",
      "Redshift",
      "Databricks",
      "Apache Spark",
      "Airflow",
      "Fivetran",
      "Kafka",
    ],
  },
  {
    name: "Cloud",
    items: ["AWS", "Microsoft Azure", "Google Cloud", "Cloudflare", "Vercel"],
  },
  {
    name: "Frontend",
    items: ["React", "Next.js", "Angular", "Vue", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Python", "Java", ".NET", "Go", "GraphQL", "REST"],
  },
  {
    name: "Mobile",
    items: ["React Native", "Flutter", "Swift", "Kotlin"],
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Redis", "Elasticsearch"],
  },
  {
    name: "DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "GitHub Actions",
      "GitLab CI",
      "Azure DevOps",
      "Argo CD",
    ],
  },
  {
    name: "Cybersecurity",
    items: [
      "OIDC / OAuth",
      "SSO",
      "secrets management",
      "SAST / DAST categories",
      "cloud security posture tooling",
    ],
  },
  {
    name: "Integration",
    items: ["REST", "GraphQL", "gRPC", "webhooks", "RabbitMQ", "Kafka", "iPaaS platforms"],
  },
  {
    name: "Testing",
    items: ["Playwright", "Cypress", "pytest", "JUnit", "k6", "contract testing"],
  },
  {
    name: "Analytics",
    items: [
      "Looker",
      "Power BI",
      "Tableau",
      "Metabase",
      "product analytics instrumentation",
    ],
  },
  {
    name: "Industrial / OT",
    items: [
      "Siemens",
      "Rockwell Automation",
      "Schneider Electric",
      "Mitsubishi Electric",
      "Ignition",
      "MQTT",
      "OPC UA",
      "Node-RED",
      "Grafana",
      "PROFINET",
      "EtherNet/IP",
      "Kepware",
      "Tailscale",
      "Cloudflare",
    ],
  },
];

export const engineeringStack = {
  frontend: ["React", "Next.js", "Angular", "Vue"],
  backend: ["Node.js", "Python", "Java", ".NET", "Go"],
  mobile: ["React Native", "Flutter", "Native iOS & Android"],
  architecture: [
    "Microservices",
    "APIs",
    "Event-driven architecture",
    "Distributed systems",
    "Cloud-native applications",
  ],
};

export const cloudPractices = [
  { title: "AWS", description: "Design, migrate, and run on AWS." },
  { title: "Microsoft Azure", description: "Apps, identity, and data platforms on Azure." },
  { title: "Google Cloud", description: "Apps, data, and AI on Google Cloud." },
  { title: "Kubernetes", description: "Container orchestration when scale and ops need it." },
  { title: "Docker", description: "Consistent builds and environments with containers." },
  { title: "CI/CD", description: "Automated build, test, and release pipelines." },
  { title: "Infrastructure as Code", description: "Infrastructure versioned and reviewed like app code." },
  { title: "Cloud migration", description: "Move workloads in sensible order, dependencies included." },
  { title: "Cloud modernization", description: "Refactor apps and platforms for cloud benefits." },
  { title: "Observability", description: "Logs, metrics, and traces for faster incident response." },
  { title: "Infrastructure management", description: "Day-to-day environment upkeep and access control." },
];

export const aiDataCapabilities = [
  "Generative AI",
  "LLM Applications",
  "AI Assistants",
  "RAG Systems",
  "Machine Learning",
  "Predictive Analytics",
  "Data Engineering",
  "Data Warehousing",
  "Data Lakes",
  "Data Governance",
  "Business Intelligence",
  "Data Visualization",
  "ETL / ELT",
  "Data Migration",
];
