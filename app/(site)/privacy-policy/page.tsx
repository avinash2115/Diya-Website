import { LegalRouteGate } from "@/components/legal/legal-route-gate";
import { getLegalDocument } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";

const doc = getLegalDocument("privacy");

export const metadata = buildMetadata({
  title: doc.title,
  description: doc.metaDescription,
  path: doc.path,
});

export default function PrivacyPolicyPage() {
  return <LegalRouteGate docId="privacy" />;
}
