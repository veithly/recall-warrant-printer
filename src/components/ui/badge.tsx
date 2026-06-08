import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "neutral" | "active" | "hold" | "blocked" | "evidence";

const tones: Record<BadgeTone, string> = {
  neutral: "border-[var(--line)] bg-white text-[var(--muted)]",
  active: "border-[var(--line)] bg-white text-[var(--ink)]",
  hold: "border-[color-mix(in_oklch,var(--success),white_50%)] bg-[color-mix(in_oklch,var(--success),white_88%)] text-[var(--success-ink)]",
  blocked: "border-[color-mix(in_oklch,var(--danger),white_45%)] bg-[color-mix(in_oklch,var(--danger),white_90%)] text-[var(--danger-ink)]",
  evidence: "border-[color-mix(in_oklch,var(--accent),white_48%)] bg-[color-mix(in_oklch,var(--accent),white_90%)] text-[var(--accent-ink)]"
};

export function Badge({
  tone = "neutral",
  className,
  children
}: {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={cn("inline-flex min-h-6 items-center rounded-[7px] border px-2 py-0.5 text-xs font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}
