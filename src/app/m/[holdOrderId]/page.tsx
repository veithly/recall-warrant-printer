import { RecallShell } from "@/components/recall-shell";

export default function MobileProofPage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <span data-placeholder-example="hold order">Hold order</span>
        <span data-placeholder-example="held rows">Held rows</span>
        <span data-next-step-cta="copy-evidence-hash">Copy evidence hash</span>
      </div>
      <RecallShell mode="mobile" />
    </>
  );
}
