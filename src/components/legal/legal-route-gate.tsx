"use client";

import { useRouter } from "next/navigation";
import { LegalModal } from "@/components/legal/legal-modal";
import { type LegalDocId } from "@/data/legal";

/** Opens the compact legal popup when someone hits a legacy legal URL. */
export function LegalRouteGate({ docId }: { docId: LegalDocId }) {
  const router = useRouter();

  return (
    <div className="min-h-[40vh]">
      <LegalModal docId={docId} onClose={() => router.push("/")} />
    </div>
  );
}
