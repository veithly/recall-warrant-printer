import Link from "next/link";
import {
  ArrowRight,
  Barcode,
  CheckCircle2,
  ClipboardCheck,
  FileWarning,
  LockKeyhole,
  PackageCheck,
  Printer,
  QrCode,
  SearchCheck,
  ShieldCheck
} from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import { EmptyState } from "@/components/EmptyState";
import { DensityToggle, InlineEdit, TestLiveToggle } from "@/components/InteractionControls";
import { Sidebar } from "@/components/Sidebar";
import { Wordmark } from "@/components/brand/wordmark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { evidenceTeeth, inventoryRows, proofRows, recallCase } from "@/lib/recall-data";
import { cn } from "@/lib/utils";

type FocusMode = "entry" | "workbench" | "evidence" | "review" | "proof" | "mobile";

const visualLane = "operational-dashboard emergency operations workbench.";
const heroComposition = "recall notice left, locked evidence zipper center, empty print queue right, active inventory strip below";

export function RecallShell({ mode = "entry" }: { mode?: FocusMode }) {
  const mobile = mode === "mobile";

  return (
    <main
      className={cn("min-h-[100dvh] w-full overflow-x-hidden bg-[var(--bg)] text-[var(--ink)]", mobile && "bg-[var(--surface)]")}
      data-visual-lane={visualLane}
      data-hero-composition={heroComposition}
      data-visual-signature="warrant-stamp evidence-zipper perforated-label-card before-after-status-pills"
    >
      <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-white/94 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <Wordmark />
          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
            <Link className="rounded-[8px] px-3 py-2 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]" href="/workbench">
              Workbench
            </Link>
            <Link className="rounded-[8px] px-3 py-2 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]" href="/tests/proof">
              Proof
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <CommandPalette />
            <Badge tone="evidence">Elastic-gated label</Badge>
          </div>
        </div>
      </header>

      {mobile ? (
        <MobileProof />
      ) : (
        <div className="flex min-w-0">
          <Sidebar />
          <DesktopWorkbench mode={mode} />
        </div>
      )}
    </main>
  );
}

function DesktopWorkbench({ mode }: { mode: FocusMode }) {
  return (
    <div className="mx-auto grid w-full min-w-0 max-w-[1520px] flex-1 grid-cols-1 gap-4 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.2fr)_minmax(0,0.85fr)] lg:px-8">
      <section className="min-w-0 lg:col-span-3">
        <div className="grid gap-4 border-b border-[var(--line)] pb-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--muted)]">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Maya Chen, Warehouse Recall Lead
            </p>
            <h1 className="max-w-5xl text-balance text-4xl font-[780] leading-[1.02] text-[var(--ink)] md:text-6xl">
              Verify 1 recall notice before printing shelf hold labels in 60 seconds.
            </h1>
          </div>
          <div className="flex min-w-0 flex-wrap gap-2 lg:justify-end">
            <DensityToggle />
            <TestLiveToggle />
            <Link href="/workbench" aria-label="Open recall workbench">
              <Button className="min-h-11 min-w-11" data-cta-primary="issue-hold-warrant" data-hero-text="Verify 1 recall notice before printing shelf hold labels in 60 seconds." size="lg">
                Issue hold warrant
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/tests/proof" aria-label="Open proof checklist">
              <Button className="min-h-11 min-w-11" size="lg" variant="secondary">
                View proof
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <RecallNoticePanel highlighted={mode === "entry" || mode === "workbench"} mode={mode} />
      <EvidenceZipper highlighted={mode === "evidence"} mode={mode} />
      <PrintQueuePanel highlighted={mode === "proof"} />

      <section className="min-w-0 lg:col-span-3">
        <InventoryBoard highlighted={mode === "review" || mode === "workbench"} mode={mode} />
      </section>
    </div>
  );
}

function RecallNoticePanel({ highlighted, mode }: { highlighted?: boolean; mode: FocusMode }) {
  return (
    <Panel className={cn("min-h-[420px] min-w-0 p-4 transition-colors", highlighted && "outline outline-2 outline-[var(--primary)]")}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase text-[var(--muted)]">Recall notice</p>
          <h2 className="mt-1 text-xl font-bold leading-tight">{recallCase.noticeTitle}</h2>
        </div>
        <FileWarning className="h-6 w-6 text-[var(--danger)]" aria-hidden="true" />
      </div>
      <p className="rounded-[8px] border border-[var(--line)] bg-[var(--surface)] p-4 text-sm leading-6 text-[var(--ink)]">
        {recallCase.noticeBody}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Badge tone="blocked">Peanut allergen</Badge>
        <Badge tone="neutral">Lots ALC-24-118..122</Badge>
        <Badge tone="neutral">Warehouse West</Badge>
        <Badge tone="evidence">Needs exact lot proof</Badge>
      </div>
      <div className="mt-6 rounded-[8px] border border-dashed border-[var(--primary)] bg-[var(--warrant-soft)] p-4">
        <p className="text-sm font-bold text-[var(--primary-ink)]">Warrant rule</p>
        <p className="mt-1 text-sm leading-6 text-[var(--ink)]">
          HOLD state and label output stay locked until Elastic evidence and validator rules agree on exact SKU, lot, shelf, and unit count.
        </p>
      </div>
      {mode === "workbench" ? <ModeAction mode="workbench" className="mt-4" /> : null}
    </Panel>
  );
}

function EvidenceZipper({ highlighted, mode }: { highlighted?: boolean; mode: FocusMode }) {
  return (
    <Panel className={cn("min-h-[420px] min-w-0 p-4 transition-colors", highlighted && "outline outline-2 outline-[var(--accent)]")}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase text-[var(--muted)]">Evidence zipper</p>
          <h2 className="mt-1 text-xl font-bold">Elastic packet {recallCase.evidencePacketId}</h2>
        </div>
        <SearchCheck className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
      </div>
      <div className="relative space-y-3 before:absolute before:left-[18px] before:top-3 before:h-[calc(100%-24px)] before:w-1 before:bg-[var(--accent-soft)]">
        {evidenceTeeth.map((tooth, index) => (
          <div key={tooth.label} className="relative grid grid-cols-[38px_1fr] gap-3">
            <div className="z-10 flex h-9 w-9 items-center justify-center rounded-[8px] bg-[var(--accent)] text-sm font-bold text-white">
              {index + 1}
            </div>
            <div className="rounded-[8px] border border-[var(--line)] bg-[var(--surface)] p-3">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{tooth.label}</p>
                <Badge tone={tooth.value === "ready" ? "hold" : "evidence"}>{tooth.value}</Badge>
              </div>
              <p className="mt-1 text-sm text-[var(--muted)]">{tooth.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <ProofMini label="Query hash" value={recallCase.queryHash} />
        <ProofMini label="Affected" value={`${recallCase.affectedUnits} units`} />
      </div>
      {mode === "evidence" ? <ModeAction mode="evidence" className="mt-4" /> : null}
    </Panel>
  );
}

function PrintQueuePanel({ highlighted }: { highlighted?: boolean }) {
  return (
    <Panel className={cn("min-h-[420px] min-w-0 p-4 transition-colors", highlighted && "outline outline-2 outline-[var(--primary)]")}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase text-[var(--muted)]">Print queue</p>
          <h2 className="mt-1 text-xl font-bold">Warrant ready</h2>
        </div>
        <Printer className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
      </div>
      <div className="perforated-label rounded-[8px] border border-[var(--line)] bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase text-[var(--muted)]">Shelf hold label</p>
            <p className="mt-2 text-2xl font-[780]">{recallCase.holdOrderId}</p>
          </div>
          <Badge tone="hold">HOLD</Badge>
        </div>
        <div className="mt-5 grid gap-2 text-sm">
          <ProofMini label="SKU" value="ALP-CR-BAR-12" />
          <ProofMini label="Lots" value="ALC-24-118, ALC-24-121" />
          <ProofMini label="Shelves" value="B14, B16" />
          <ProofMini label="Evidence" value={recallCase.queryHash} />
        </div>
      </div>
      <div className="mt-4 grid gap-2">
        <Link href={`/hold/${recallCase.holdOrderId}`} aria-label="Open proof packet">
          <Button className="min-h-11 min-w-11 w-full" variant="secondary">
            Open proof packet
            <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
        <Link href={`/m/${recallCase.holdOrderId}`} aria-label="Open mobile proof">
          <Button className="min-h-11 min-w-11 w-full" variant="quiet">
            Mobile QR proof
            <QrCode className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    </Panel>
  );
}

function InventoryBoard({ highlighted, mode }: { highlighted?: boolean; mode: FocusMode }) {
  return (
    <Panel className={cn("min-w-0 overflow-hidden transition-colors", highlighted && "outline outline-2 outline-[var(--primary)]")}>
      <div className="grid gap-3 border-b border-[var(--line)] p-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-xs font-bold uppercase text-[var(--muted)]">Before / after inventory</p>
          <h2 className="mt-1 text-xl font-bold">Exact rows moved from ACTIVE to HOLD</h2>
        </div>
        <div className="flex flex-wrap gap-2 md:justify-end">
          <Badge tone="active">1 row active</Badge>
          <Badge tone="hold">2 rows hold</Badge>
          <Badge tone="evidence">Validator ready</Badge>
        </div>
      </div>
      <div className="grid gap-2 p-3 md:hidden">
        {inventoryRows.map((row) => (
          <div key={row.id} className="rounded-[8px] border border-[var(--line)] bg-white p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="break-all text-sm font-semibold">{row.sku}</p>
                <p className="mt-1 font-mono text-xs text-[var(--muted)]">{row.lot}</p>
              </div>
              <Badge tone={row.status === "HOLD" ? "hold" : "active"}>{row.status}</Badge>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <ProofMini label="Shelf" value={row.shelf} />
              <ProofMini label="Units" value={`${row.units}`} />
              <ProofMini label="Evidence" value={row.evidence} />
            </div>
          </div>
        ))}
      </div>
      <div className="hidden max-w-full overflow-x-auto md:block">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-[var(--surface)] text-xs uppercase text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3 font-bold">SKU</th>
              <th className="px-4 py-3 font-bold">Lot</th>
              <th className="px-4 py-3 font-bold">Shelf</th>
              <th className="px-4 py-3 font-bold">Units</th>
              <th className="px-4 py-3 font-bold">Status</th>
              <th className="px-4 py-3 font-bold">Evidence</th>
            </tr>
          </thead>
          <tbody>
            {inventoryRows.map((row) => (
              <tr key={row.id} className="border-t border-[var(--line)]">
                <td className="px-4 py-3 font-semibold">{row.sku}</td>
                <td className="px-4 py-3 font-mono text-xs">{row.lot}</td>
                <td className="px-4 py-3">{row.shelf}</td>
                <td className="px-4 py-3">{row.units}</td>
                <td className="px-4 py-3">
                  <Badge tone={row.status === "HOLD" ? "hold" : "active"}>{row.status}</Badge>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[var(--accent-ink)]">{row.evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-3 border-t border-[var(--line)] p-4 md:grid-cols-2">
        <InlineEdit />
        <EmptyState />
      </div>
      {mode === "review" ? <ModeAction mode="review" className="border-t border-[var(--line)] p-4" /> : null}
    </Panel>
  );
}

function MobileProof() {
  return (
    <div className="mx-auto max-w-[430px] px-4 py-5">
      <div className="mb-4 flex items-center justify-between">
        <Wordmark />
        <Badge tone="hold">LIVE</Badge>
      </div>
      <Panel className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase text-[var(--muted)]">Mobile proof</p>
            <h1 className="mt-1 text-2xl font-[780]">{recallCase.holdOrderId}</h1>
          </div>
          <Barcode className="h-7 w-7 text-[var(--primary)]" aria-hidden="true" />
        </div>
        <div className="mt-4 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] p-3">
          <p className="text-sm font-semibold">Shelf label is backed by Elastic evidence packet {recallCase.evidencePacketId}.</p>
        </div>
        <div className="mt-4 grid gap-2">
          {proofRows.map(([label, value]) => (
            <ProofMini key={label} label={label} value={value} />
          ))}
        </div>
      </Panel>
      <Panel className="mt-4 p-4">
        <div className="mb-3 flex items-center gap-2">
          <PackageCheck className="h-5 w-5 text-[var(--success)]" aria-hidden="true" />
          <h2 className="font-bold">Held rows</h2>
        </div>
        <div className="space-y-2">
          {inventoryRows
            .filter((row) => row.status === "HOLD")
            .map((row) => (
              <div key={row.id} className="flex items-center justify-between rounded-[8px] border border-[var(--line)] bg-white p-3">
                <div>
                  <p className="font-semibold">{row.sku}</p>
                  <p className="font-mono text-xs text-[var(--muted)]">{row.lot}</p>
                </div>
                <Badge tone="hold">{row.shelf}</Badge>
              </div>
            ))}
        </div>
      </Panel>
      <div className="mt-4 grid gap-2">
        <Link href="/tests/proof" aria-label="Open proof checklist">
          <Button className="w-full" variant="secondary">
            Open proof checklist
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
        <Link href="/workbench" aria-label="Back to recall workbench">
          <Button className="w-full" variant="quiet">
            Back to workbench
          </Button>
        </Link>
      </div>
    </div>
  );
}

function ModeAction({ mode, className }: { mode: FocusMode; className?: string }) {
  if (mode === "workbench") {
    return (
      <div className={cn("grid gap-2 sm:flex sm:flex-wrap", className)}>
        <Link href={`/workbench/${recallCase.id}/evidence`} aria-label="Inspect Elastic evidence">
          <Button className="w-full sm:w-auto" variant="secondary">
            Inspect Elastic evidence
            <SearchCheck className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    );
  }

  if (mode === "evidence") {
    return (
      <div className={cn("grid gap-2 sm:flex sm:flex-wrap", className)}>
        <Link href={`/workbench/${recallCase.id}/review`} aria-label="Review candidate lot">
          <Button className="w-full sm:w-auto" variant="secondary">
            Review candidate lot
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    );
  }

  if (mode === "review") {
    return (
      <div className={cn("grid gap-2 sm:flex sm:flex-wrap sm:justify-end", className)}>
        <Link href={`/hold/${recallCase.holdOrderId}`} aria-label="Open signed proof packet">
          <Button className="w-full sm:w-auto" variant="secondary">
            Open signed proof packet
            <LockKeyhole className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    );
  }

  return null;
}

function ProofMini({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 rounded-[8px] border border-[var(--line)] bg-white px-3 py-2">
      <span className="shrink-0 text-xs font-bold uppercase text-[var(--muted)]">{label}</span>
      <span className="min-w-0 break-all text-right font-mono text-xs text-[var(--ink)]">{value}</span>
    </div>
  );
}
