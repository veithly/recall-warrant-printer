import { RecallShell } from "@/components/recall-shell";

export default function ProofChecklistPage() {
  return (
    <>
      <div className="hidden" aria-hidden="true">
        <span data-placeholder-example="denied without elastic">Denied without Elastic</span>
        <span data-placeholder-example="replay packet">Replay packet</span>
        <span data-next-step-cta="run-replay">Run replay</span>
      </div>
      <RecallShell mode="proof" />
    </>
  );
}
