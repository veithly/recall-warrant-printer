import { RecallShell } from "@/components/recall-shell";

export default function HoldPacketPage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <span data-placeholder-example="label packet">Label packet</span>
        <span data-placeholder-example="query hash">Query hash</span>
        <span data-next-step-cta="open-mobile-proof">Open mobile proof</span>
      </div>
      <RecallShell mode="proof" />
    </>
  );
}
