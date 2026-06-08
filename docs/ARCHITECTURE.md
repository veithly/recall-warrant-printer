# Architecture

Recall Warrant Printer is a recall-operations workbench. It converts a single recall notice into a shelf hold packet only after the product can prove the lot/SKU match with Elastic evidence and deterministic validation.

## System map

```mermaid
flowchart LR
  user["Warehouse lead"] --> ui["Next.js App Router UI"]
  ui --> api["Server route"]
  api --> gemini["Gemini extraction"]
  gemini --> plan["Bounded evidence plan"]
  plan --> elastic["Elastic MCP / Elasticsearch"]
  elastic --> packet["Evidence packet + query hash"]
  packet --> validator["TypeScript validator"]
  validator --> hold["HOLD order + label packet"]
  hold --> mobile["/m/[holdOrderId] mobile proof"]
```

## Core loop

1. The operator opens the deployed Worker and clicks **Issue hold warrant**.
2. The workbench shows the recall notice, inventory rows, evidence zipper, validator state, and print queue.
3. Gemini extracts product family, lot range, risk type, and the evidence lookup plan.
4. Elastic MCP returns the evidence packet used by the label gate.
5. The validator checks selected lot, SKU family, evidence packet ID, and query hash.
6. A HOLD packet appears only when those checks pass.
7. The mobile proof route shows the same hold ID, affected units, packet ID, and held rows.

## Agent boundary

Gemini is useful but not trusted blindly. It handles extraction and planning:

```ts
{
  productFamily: string,
  lotRange: string,
  riskType: string,
  toolPlan: string[]
}
```

The validator decides permission:

```ts
{
  state: "WARRANT_READY" | "BLOCKED",
  reason: string
}
```

That split is the core safety decision. A model can suggest a path, but the label gate uses deterministic TypeScript logic.

## Evidence packet

The visible packet carries:

| Field | Purpose |
| --- | --- |
| `evidencePacketId` | Links the label to the Elastic evidence packet. |
| `queryHash` | Replays the evidence lookup boundary. |
| `affectedUnits` | Shows the inventory count behind the hold. |
| `holdOrderId` | Shared object across desktop packet and mobile proof. |
| `inventoryDiff` | Shows which rows moved from ACTIVE to HOLD. |

## Data model

The P0 demo uses deterministic case data so judges can replay the same path. The model is still shaped like the production tables:

| Entity | Fields |
| --- | --- |
| Recall case | case ID, notice title/body, operator, state, packet ID, query hash. |
| Inventory row | SKU, lot, shelf, units, status, evidence ID. |
| Evidence tooth | label, source value, detail, pass/fail state. |
| Hold packet | hold ID, affected rows, packet ID, proof route, printable label payload. |

## Deployment

The app deploys through OpenNext to Cloudflare Workers:

```mermaid
flowchart LR
  repo["GitHub repo"] --> build["OpenNext build"]
  build --> worker["Cloudflare Worker"]
  worker --> assets["Workers Assets"]
  worker --> secrets["Worker secrets"]
  worker --> live["Public URL"]
```

Live URL: `https://recall-warrant-printer.veithly.workers.dev`

## Secrets

All runtime credentials are server-only:

| Env var | Used for |
| --- | --- |
| `GEMINI_API_KEY` / `GOOGLE_API_KEY` | Gemini extraction. |
| `ELASTIC_MCP_URL` | Partner MCP evidence retrieval. |
| `ELASTICSEARCH_URL` | Direct Elasticsearch fallback. |
| `ELASTIC_API_KEY` | Elastic auth. |
| `AGENT_SERVICE_SHARED_SECRET` | Future split-agent service trust boundary. |

## Failure behavior

| Failure | Product behavior |
| --- | --- |
| Missing evidence packet | Validator returns BLOCKED. |
| SKU outside recalled family | Validator returns BLOCKED. |
| Lot outside recalled range | Validator returns BLOCKED. |
| Gemini unavailable | The workbench keeps deterministic sample data and does not claim a live extraction. |
| Mobile proof opened late | It shows the replayable hold packet rather than requiring a session. |

## Test evidence

The deployed smoke test covers:

- Home page opens.
- Workbench first action is reachable.
- Proof packet route renders.
- Mobile proof route renders.

Run:

```bash
DEPLOYED_URL=https://recall-warrant-printer.veithly.workers.dev npx playwright test tests/deployed-smoke.spec.ts --reporter=list
```

## Why this is not a summary app

The output is not an LLM paragraph. The output is a hold packet whose existence depends on a proof packet and validator decision. That artifact is what a warehouse team can print, scan, replay, and audit.

