"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import Link from "next/link";

const actions = [
  { label: "Open workbench", href: "/workbench" },
  { label: "Inspect Elastic evidence", href: "/workbench/CASE-RWP-2406/evidence" },
  { label: "Review candidate lots", href: "/workbench/CASE-RWP-2406/review" },
  { label: "Open hold packet", href: "/hold/HOLD-2406-118" },
  { label: "Open mobile proof", href: "/m/HOLD-2406-118" }
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative">
      <button
        className="inline-flex min-h-11 min-w-11 items-center rounded-[8px] border border-[var(--line)] bg-white px-3 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface)]"
        type="button"
        onClick={() => setOpen((value) => !value)}
      >
        Cmd K
      </button>
      {open ? (
        <Command className="absolute right-0 top-12 z-50 w-[min(420px,calc(100vw-32px))] rounded-[8px] border border-[var(--line)] bg-white p-2 shadow-[0_12px_30px_rgba(29,36,48,0.16)]">
          <Command.Input className="h-11 w-full rounded-[8px] border border-[var(--line)] px-3 text-sm outline-none focus:border-[var(--accent)]" aria-label="Search workbench actions" />
          <Command.List className="mt-2 grid gap-1">
            {actions.map((action) => (
              <Command.Item key={action.href} value={action.label} className="rounded-[8px] px-3 py-2 text-sm aria-selected:bg-[var(--surface)]">
                <Link href={action.href}>{action.label}</Link>
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      ) : null}
    </div>
  );
}
