import { SearchCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EmptyState() {
  return (
    <div className="rounded-[8px] border border-dashed border-[var(--line)] bg-white p-4">
      <SearchCheck className="mb-3 h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
      <h3 className="font-bold">Load a recall case</h3>
      <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
        Start with one seeded recall notice, then validate exact lot evidence before any label can print.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span data-placeholder-example="allergen recall" className="rounded-[7px] border border-[var(--line)] px-2 py-1 text-xs font-semibold">Allergen recall</span>
        <span data-placeholder-example="wrong lot exclusion" className="rounded-[7px] border border-[var(--line)] px-2 py-1 text-xs font-semibold">Wrong lot exclusion</span>
        <span data-placeholder-example="mobile proof" className="rounded-[7px] border border-[var(--line)] px-2 py-1 text-xs font-semibold">Mobile proof</span>
      </div>
      <Button className="mt-4 min-h-11 min-w-11" data-empty-cta="load-recall-case" type="button" variant="secondary">
        Load recall case
      </Button>
    </div>
  );
}
