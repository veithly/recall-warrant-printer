import Link from "next/link";
import { ClipboardCheck, FileWarning, ListChecks, PackageCheck, PanelLeftClose, QrCode, Search } from "lucide-react";

const items = [
  { href: "/workbench", label: "Workbench", icon: FileWarning },
  { href: "/workbench/CASE-RWP-2406/evidence", label: "Evidence", icon: Search },
  { href: "/workbench/CASE-RWP-2406/review", label: "Review", icon: ListChecks },
  { href: "/hold/HOLD-2406-118", label: "Packet", icon: PackageCheck },
  { href: "/m/HOLD-2406-118", label: "Mobile", icon: QrCode }
];

export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-[var(--line)] bg-white px-3 py-4 lg:block" aria-label="Workbench navigation">
      <button
        className="mb-3 inline-flex min-h-11 min-w-11 items-center gap-2 rounded-[8px] px-3 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface)]"
        data-collapse-toggle="sidebar"
        type="button"
      >
        <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
        Compact rail
      </button>
      <nav className="grid gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="flex min-h-11 items-center gap-2 rounded-[8px] px-3 text-sm font-semibold text-[var(--ink)] hover:bg-[var(--surface)]">
              <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-4 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] p-3 text-xs text-[var(--muted)]">
        <ClipboardCheck className="mb-2 h-4 w-4 text-[var(--primary)]" aria-hidden="true" />
        Search any route with Cmd K.
      </div>
    </aside>
  );
}
