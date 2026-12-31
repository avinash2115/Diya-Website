import { LegalRouteGate } from "@/components/legal/legal-route-gate";
import { getLegalDocument } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

const doc = getLegalDocument("cookies");

export const metadata = buildMetadata({
  title: doc.title,
  description: doc.metaDescription,
  path: doc.path,
});

export default function CookiePolicyPage() {
  return <LegalRouteGate docId="cookies" />;
}
