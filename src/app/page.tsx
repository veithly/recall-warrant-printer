import { RecallShell } from "@/components/recall-shell";

export default function HomePage() {
  return (
    <div data-cta-primary="issue-hold-warrant" data-hero-text="Verify 1 recall notice before printing shelf hold labels in 60 seconds.">
      <RecallShell mode="entry" />
    </div>
  );
}
