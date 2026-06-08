export type CandidateInput = {
  sku: string;
  lot: string;
  evidencePacketId: string;
  queryHash: string;
  selected: boolean;
};

export type ValidatorDecision = {
  state: "WARRANT_READY" | "BLOCKED";
  reason: string;
};

const allowedLots = new Set(["ALC-24-118", "ALC-24-119", "ALC-24-120", "ALC-24-121", "ALC-24-122"]);

export function validateHoldCandidate(candidate: CandidateInput): ValidatorDecision {
  if (!candidate.selected) {
    return { state: "BLOCKED", reason: "Candidate was excluded by reviewer." };
  }

  if (!candidate.evidencePacketId || !candidate.queryHash) {
    return { state: "BLOCKED", reason: "Elastic evidence packet and query hash are required." };
  }

  if (!candidate.sku.startsWith("ALP-CR-BAR")) {
    return { state: "BLOCKED", reason: "SKU is outside the recalled product family." };
  }

  if (!allowedLots.has(candidate.lot)) {
    return { state: "BLOCKED", reason: "Lot is outside the recalled range." };
  }

  return { state: "WARRANT_READY", reason: "Exact SKU, lot, and Elastic evidence requirements pass." };
}
