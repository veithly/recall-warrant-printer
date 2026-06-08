import { RecallShell } from "@/components/recall-shell";

export default function WorkbenchPage() {
  return (
    <>
      <div className="hidden" aria-hidden="true">
        <span data-placeholder-example="issue hold warrant">Issue hold warrant</span>
        <span data-placeholder-example="open proof packet">Open proof packet</span>
        <span data-next-step-cta="inspect-elastic-evidence">Inspect Elastic evidence</span>
      </div>
      <RecallShell mode="workbench" />
    </>
  );
}
