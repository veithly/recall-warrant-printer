export type InventoryStatus = "ACTIVE" | "HOLD";
export type WarrantState = "INTAKE" | "EVIDENCE_PENDING" | "MATCH_REVIEW" | "WARRANT_READY" | "BLOCKED" | "HOLD_ISSUED";

export const recallCase = {
  id: "CASE-RWP-2406",
  operator: "Maya Chen",
  role: "Warehouse Recall Lead",
  noticeTitle: "Undeclared peanut allergen: Alpine Crunch Protein Bars",
  noticeBody:
    "Recall notice flags Alpine Crunch Protein Bars, chocolate almond, lots ALC-24-118 through ALC-24-122, distributed to western warehouse shelves B12-B18.",
  state: "MATCH_REVIEW" as WarrantState,
  evidencePacketId: "EP-4A91-ELASTIC",
  queryHash: "qh_9f72c1a8",
  holdOrderId: "HOLD-2406-118",
  affectedUnits: 184
};

export const inventoryRows = [
  {
    id: "inv-118",
    sku: "ALP-CR-BAR-12",
    lot: "ALC-24-118",
    shelf: "B14",
    units: 72,
    status: "HOLD" as InventoryStatus,
    evidence: "elastic-doc-recall-118"
  },
  {
    id: "inv-121",
    sku: "ALP-CR-BAR-12",
    lot: "ALC-24-121",
    shelf: "B16",
    units: 112,
    status: "HOLD" as InventoryStatus,
    evidence: "elastic-doc-invoice-121"
  },
  {
    id: "inv-207",
    sku: "ALP-CR-BAR-6",
    lot: "ALC-24-207",
    shelf: "B18",
    units: 54,
    status: "ACTIVE" as InventoryStatus,
    evidence: "excluded-lot-review"
  }
];

export const evidenceTeeth = [
  {
    label: "Recall Text",
    value: "doc 118",
    detail: "product family, allergen, lot range"
  },
  {
    label: "Product Doc",
    value: "sku map",
    detail: "aliases and pack size"
  },
  {
    label: "Inventory Lot",
    value: "2 exact",
    detail: "shelf rows B14 and B16"
  },
  {
    label: "Aggregation",
    value: "184 units",
    detail: "Elastic count by lot"
  },
  {
    label: "Validator",
    value: "ready",
    detail: "label gate is open"
  }
];

export const proofRows = [
  ["Elastic packet", recallCase.evidencePacketId],
  ["Query hash", recallCase.queryHash],
  ["Hold order", recallCase.holdOrderId],
  ["Affected units", `${recallCase.affectedUnits}`]
] as const;
