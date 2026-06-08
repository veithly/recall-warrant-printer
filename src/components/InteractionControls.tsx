"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function DensityToggle() {
  const [density, setDensity] = useState("comfortable");

  function changeDensity(next: string) {
    setDensity(next);
    document.documentElement.dataset.density = next;
  }

  return (
    <label className="inline-flex min-h-11 items-center gap-2 rounded-[8px] border border-[var(--line)] bg-white px-3 text-sm font-semibold text-[var(--muted)]">
      Density
      <select
        className="rounded-[6px] border border-[var(--line)] bg-white px-2 py-1 text-[var(--ink)]"
        value={density}
        data-density={density}
        onChange={(event) => changeDensity(event.target.value)}
      >
        <option value="compact">Compact</option>
        <option value="comfortable">Comfortable</option>
      </select>
    </label>
  );
}

export function TestLiveToggle() {
  const [mode, setMode] = useState<"test" | "live">("test");
  return (
    <button
      className="inline-flex min-h-11 min-w-11 items-center gap-2 rounded-[8px] border border-[var(--line)] bg-white px-3 text-sm font-semibold text-[var(--muted)] hover:bg-[var(--surface)]"
      data-mode={mode === "live" ? "live-mode" : "test-mode"}
      type="button"
      onClick={() => setMode((value) => (value === "test" ? "live" : "test"))}
    >
      <span className="h-2 w-2 rounded-full bg-[var(--success)]" aria-hidden="true" />
      {mode === "test" ? "Test evidence" : "Live evidence"}
    </button>
  );
}

export function InlineEdit() {
  const [lot, setLot] = useState("ALC-24-121");
  const [status, setStatus] = useState("Ready");

  async function validateInlineLot() {
    setStatus("Revalidating");
    const response = await fetch("/api/validator/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sku: "ALP-CR-BAR-12",
        lot,
        selected: true,
        evidencePacketId: "EP-4A91-ELASTIC",
        queryHash: "qh_9f72c1a8"
      })
    });
    const decision = (await response.json()) as { state: string };
    setStatus(decision.state === "WARRANT_READY" ? "Ready" : "Blocked");
  }

  return (
    <div className="rounded-[8px] border border-[var(--line)] bg-white p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase text-[var(--muted)]">Inline lot edit</p>
        <Badge tone={status === "Blocked" ? "blocked" : "evidence"}>{status}</Badge>
      </div>
      <div
        className="mt-2 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-3 py-2 font-mono text-sm outline-none focus:border-[var(--accent)]"
        contentEditable={true}
        suppressContentEditableWarning
        onInput={(event) => setLot(event.currentTarget.textContent ?? "")}
      >
        {lot}
      </div>
      <Button className="mt-3 min-h-11 min-w-11" type="button" variant="secondary" onClick={validateInlineLot}>
        Revalidate lot
      </Button>
    </div>
  );
}
