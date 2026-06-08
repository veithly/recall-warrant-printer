import { RecallShell } from "@/components/recall-shell";

export default function ReviewPage() {
  return (
    <>
      <div className="sr-only" aria-hidden="true">
        <span data-placeholder-example="wrong lot exclusion">Wrong lot exclusion</span>
        <span data-placeholder-example="lot code edit">Lot code edit</span>
        <span data-next-step-cta="sign-warrant">Sign warrant</span>
      </div>
      <RecallShell mode="review" />
    </>
  );
}
