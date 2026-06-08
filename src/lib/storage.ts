import { recallCase, inventoryRows, proofRows, type InventoryStatus, type WarrantState } from "@/lib/recall-data";

export type RecallSession = {
  sessionId: string;
  userId: string;
  roleId: "warehouse-lead" | "ops-manager" | "mobile-reviewer";
  caseId: string;
};

export type RecallCaseRecord = {
  caseId: string;
  ownerId: string;
  roleId: RecallSession["roleId"];
  status: WarrantState;
  evidencePacketId: string;
  holdOrderId: string;
};

export type InventoryRecord = {
  rowId: string;
  caseId: string;
  ownerId: string;
  sku: string;
  lot: string;
  shelf: string;
  units: number;
  status: InventoryStatus;
};

export type D1PreparedStatement = {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
  run(): Promise<{ success: boolean }>;
};

export type D1Database = {
  prepare(sql: string): D1PreparedStatement;
};

export function buildD1Queries(db: D1Database) {
  return {
    getCase(caseId: string, userId: string) {
      return db.prepare("select * from recall_cases where caseId = ? and ownerId = ?").bind(caseId, userId).first<RecallCaseRecord>();
    },
    listInventory(caseId: string, userId: string) {
      return db.prepare("select * from inventory_rows where caseId = ? and ownerId = ? order by shelf asc").bind(caseId, userId).all<InventoryRecord>();
    },
    writeHoldOrder(caseId: string, holdOrderId: string, userId: string) {
      return db
        .prepare("update recall_cases set status = ?, holdOrderId = ? where caseId = ? and ownerId = ?")
        .bind("HOLD_ISSUED", holdOrderId, caseId, userId)
        .run();
    }
  };
}

export function getTrialSession(): RecallSession {
  return {
    sessionId: "session-rwp-trial",
    userId: "user-maya-chen",
    roleId: "warehouse-lead",
    caseId: recallCase.id
  };
}

export function getSeededCaseRecord(): RecallCaseRecord {
  const session = getTrialSession();
  return {
    caseId: recallCase.id,
    ownerId: session.userId,
    roleId: session.roleId,
    status: recallCase.state,
    evidencePacketId: recallCase.evidencePacketId,
    holdOrderId: recallCase.holdOrderId
  };
}

export function getSeededInventoryRecords(): InventoryRecord[] {
  const session = getTrialSession();
  return inventoryRows.map((row) => ({
    rowId: row.id,
    caseId: recallCase.id,
    ownerId: session.userId,
    sku: row.sku,
    lot: row.lot,
    shelf: row.shelf,
    units: row.units,
    status: row.status
  }));
}

export function getProofPacketSummary() {
  const session = getTrialSession();
  return {
    userId: session.userId,
    roleId: session.roleId,
    caseId: recallCase.id,
    holdOrderId: recallCase.holdOrderId,
    proofRows
  };
}
