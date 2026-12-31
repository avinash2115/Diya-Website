export type TechIconName =
  | "sparkles"
  | "shield"
  | "database"
  | "webhook"
  | "cloud"
  | "workflow"
  | "chart"
  | "layers"
  | "key"
  | "eye"
  | "boxes"
  | "pen"
  | "check"
  | "cpu"
  | "link"
  | "factory";

export type TechMark =
  | { kind: "image"; src: string }
  | { kind: "icon"; name: TechIconName };

function si(slug: string, color: string) {
  return `https://cdn.simpleicons.org/${slug}/${color}`;
}

function normalize(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9./+\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const logos: Record<string, TechMark> = {
  react: { kind: "image", src: si("react", "61DAFB") },
  "react native": { kind: "image", src: si("react", "61DAFB") },
  "next.js": { kind: "image", src: si("nextdotjs", "000000") },
  nextjs: { kind: "image", src: si("nextdotjs", "000000") },
  angular: { kind: "image", src: si("angular", "DD0031") },
  vue: { kind: "image", src: si("vuedotjs", "4FC08D") },
  typescript: { kind: "image", src: si("typescript", "3178C6") },
  "tailwind css": { kind: "image", src: si("tailwindcss", "06B6D4") },
  "node.js": { kind: "image", src: si("nodedotjs", "5FA04E") },
  nodejs: { kind: "image", src: si("nodedotjs", "5FA04E") },
  python: { kind: "image", src: si("python", "3776AB") },
  java: { kind: "image", src: si("openjdk", "437291") },
  ".net": { kind: "image", src: si("dotnet", "512BD4") },
  "net / java legacy core": { kind: "image", src: si("dotnet", "512BD4") },
  go: { kind: "image", src: si("go", "00ADD8") },
  graphql: { kind: "image", src: si("graphql", "E10098") },
  flutter: { kind: "image", src: si("flutter", "02569B") },
  swift: { kind: "image", src: si("swift", "F05138") },
  kotlin: { kind: "image", src: si("kotlin", "7F52FF") },
  firebase: { kind: "image", src: si("firebase", "FFCA28") },
  postgresql: { kind: "image", src: si("postgresql", "4169E1") },
  mysql: { kind: "image", src: si("mysql", "4479A1") },
  "sql server": { kind: "image", src: "/logos/sqlserver.svg" },
  mongodb: { kind: "image", src: si("mongodb", "47A248") },
  redis: { kind: "image", src: si("redis", "FF4438") },
  elasticsearch: { kind: "image", src: si("elasticsearch", "005571") },
  docker: { kind: "image", src: si("docker", "2496ED") },
  kubernetes: { kind: "image", src: si("kubernetes", "326CE5") },
  terraform: { kind: "image", src: si("terraform", "7B42BC") },
  "github actions": { kind: "image", src: si("githubactions", "2088FF") },
  "gitlab ci": { kind: "image", src: si("gitlab", "FC6D26") },
  "azure devops": { kind: "image", src: "/logos/azuredevops.svg" },
  "argo cd": { kind: "image", src: si("argo", "EF7B4D") },
  aws: { kind: "image", src: "/logos/aws.svg" },
  "aws bedrock": { kind: "image", src: "/logos/aws.svg" },
  "microsoft azure": { kind: "image", src: "/logos/azure.svg" },
  azure: { kind: "image", src: "/logos/azure.svg" },
  "azure openai": { kind: "image", src: "/logos/azure.svg" },
  "google cloud": { kind: "image", src: si("googlecloud", "4285F4") },
  "vertex ai": { kind: "image", src: si("googlecloud", "4285F4") },
  cloudflare: { kind: "image", src: si("cloudflare", "F38020") },
  vercel: { kind: "image", src: si("vercel", "000000") },
  pytorch: { kind: "image", src: si("pytorch", "EE4C2C") },
  "scikit-learn": { kind: "image", src: si("scikitlearn", "F7931E") },
  "scikit learn": { kind: "image", src: si("scikitlearn", "F7931E") },
  langchain: { kind: "image", src: si("langchain", "1C3C3C") },
  huggingface: { kind: "image", src: si("huggingface", "FFD21E") },
  anthropic: { kind: "image", src: si("anthropic", "191919") },
  mlflow: { kind: "image", src: si("mlflow", "0194E2") },
  dbt: { kind: "image", src: "/logos/dbt.svg" },
  snowflake: { kind: "image", src: si("snowflake", "29B5E8") },
  bigquery: { kind: "image", src: si("googlebigquery", "669DF6") },
  redshift: { kind: "image", src: "/logos/redshift.svg" },
  databricks: { kind: "image", src: si("databricks", "FF3621") },
  "apache spark": { kind: "image", src: si("apachespark", "E25A1C") },
  airflow: { kind: "image", src: si("apacheairflow", "017CEE") },
  kafka: { kind: "image", src: si("apachekafka", "231F20") },
  rabbitmq: { kind: "image", src: si("rabbitmq", "FF6600") },
  looker: { kind: "image", src: si("looker", "4285F4") },
  "power bi": { kind: "image", src: "/logos/powerbi.svg" },
  tableau: { kind: "image", src: "/logos/tableau.svg" },
  metabase: { kind: "image", src: si("metabase", "509EE3") },
  prometheus: { kind: "image", src: si("prometheus", "E6522C") },
  grafana: { kind: "image", src: si("grafana", "F46800") },
  figma: { kind: "image", src: si("figma", "F24E1E") },
  playwright: { kind: "image", src: "/logos/playwright.svg" },
  cypress: { kind: "image", src: si("cypress", "69D3A7") },
  pytest: { kind: "image", src: si("pytest", "0A9EDC") },
  junit: { kind: "image", src: si("junit5", "25A162") },
  k6: { kind: "image", src: si("k6", "7D64FF") },
  "uipath-class rpa": { kind: "image", src: si("uipath", "FA4616") },
  "postman-class api testing": { kind: "image", src: si("postman", "FF6C37") },
  "ci/cd": { kind: "image", src: si("githubactions", "2088FF") },
  "ci cd": { kind: "image", src: si("githubactions", "2088FF") },
  siemens: { kind: "image", src: si("siemens", "009999") },
  "rockwell automation": { kind: "image", src: si("rockwellautomation", "CD163F") },
  rockwell: { kind: "image", src: si("rockwellautomation", "CD163F") },
  "schneider electric": { kind: "image", src: si("schneiderelectric", "3DCD58") },
  schneider: { kind: "image", src: si("schneiderelectric", "3DCD58") },
  "mitsubishi electric": { kind: "image", src: si("mitsubishi", "E60012") },
  mitsubishi: { kind: "image", src: si("mitsubishi", "E60012") },
  ignition: { kind: "image", src: si("inductiveautomation", "202020") },
  "inductive automation": { kind: "image", src: si("inductiveautomation", "202020") },
  mqtt: { kind: "image", src: si("mqtt", "660066") },
  "node-red": { kind: "image", src: si("nodered", "8F0000") },
  nodered: { kind: "image", src: si("nodered", "8F0000") },
  tailscale: { kind: "image", src: si("tailscale", "242424") },
};

export function getTechMark(name: string): TechMark {
  const key = normalize(name);
  if (logos[key]) return logos[key];

  if (key.includes("openai") || key.includes("llm") || key.includes("llamaindex")) {
    return { kind: "icon", name: "sparkles" };
  }
  if (
    key.includes("oauth") ||
    key.includes("sso") ||
    key.includes("secret") ||
    key.includes("sast") ||
    key.includes("dast") ||
    key.includes("security") ||
    key.includes("siem")
  ) {
    return { kind: "icon", name: "shield" };
  }
  if (
    key.includes("vector") ||
    key.includes("database") ||
    key.includes("warehouse") ||
    key.includes("sql") ||
    key.includes("data platform")
  ) {
    return { kind: "icon", name: "database" };
  }
  if (key.includes("webhook") || key.includes("rest") || key.includes("grpc") || key.includes("api")) {
    return { kind: "icon", name: "webhook" };
  }
  if (key.includes("cloud") || key.includes("environment") || key.includes("fivetran")) {
    return { kind: "icon", name: "cloud" };
  }
  if (
    key.includes("workflow") ||
    key.includes("orchestr") ||
    key.includes("rpa") ||
    key.includes("automate") ||
    key.includes("queue") ||
    key.includes("bus") ||
    key.includes("message")
  ) {
    return { kind: "icon", name: "workflow" };
  }
  if (key.includes("analytics") || key.includes("bi ") || key === "bi layer") {
    return { kind: "icon", name: "chart" };
  }
  if (key.includes("observab") || key.includes("monitor")) {
    return { kind: "icon", name: "eye" };
  }
  if (key.includes("test") || key.includes("evaluation") || key.includes("contract")) {
    return { kind: "icon", name: "check" };
  }
  if (key.includes("design") || key.includes("accessib") || key.includes("figma")) {
    return { kind: "icon", name: "pen" };
  }
  if (key.includes("container") || key.includes("ipaas") || key.includes("mulesoft")) {
    return { kind: "icon", name: "boxes" };
  }
  if (key.includes("auth") || key.includes("access") || key.includes("oidc")) {
    return { kind: "icon", name: "key" };
  }
  if (key.includes("integrat") || key.includes("pipeline") || key.includes("connector") || key.includes("elt")) {
    return { kind: "icon", name: "link" };
  }
  if (
    key.includes("plc") ||
    key.includes("scada") ||
    key.includes("hmi") ||
    key.includes("opc") ||
    key.includes("profinet") ||
    key.includes("ethernet") ||
    key.includes("modbus") ||
    key.includes("kepware") ||
    key.includes("jump host") ||
    key.includes("sparkplug") ||
    key.includes("safety plc")
  ) {
    return { kind: "icon", name: "factory" };
  }
  if (key.includes("architect") || key.includes("stack") || key.includes("layer") || key.includes("platform")) {
    return { kind: "icon", name: "layers" };
  }

  return { kind: "icon", name: "cpu" };
}
