import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Panel({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <section
      className={cn("rounded-[8px] border border-[var(--line)] bg-white shadow-[0_1px_0_var(--shadow-line)]", className)}
      {...props}
    >
      {children}
    </section>
  );
}
