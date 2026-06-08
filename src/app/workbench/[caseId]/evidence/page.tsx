import { RecallShell } from "@/components/recall-shell";

export default function EvidencePage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <span data-placeholder-example="recall text evidence">Recall text evidence</span>
        <span data-placeholder-example="inventory lot evidence">Inventory lot evidence</span>
        <span data-next-step-cta="review-candidates">Review candidates</span>
      </div>
      <RecallShell mode="evidence" />
    </>
  );
}
