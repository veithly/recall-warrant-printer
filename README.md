# Recall Warrant Printer

> **Verify recall evidence before printing shelf hold labels.** Verify 1 recall notice before printing shelf hold labels in 60 seconds.

<div align="center">

<img src="./docs/screenshots/hero.png" alt="Recall Warrant Printer hero screen" width="100%" />

### It prints recall labels, not summaries.

_A warehouse lead starts with one allergen notice. The app extracts the risk, pulls Elastic evidence, validates the exact lot/SKU match, and only then creates a shelf hold packet._

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open-0f766e?style=for-the-badge)](https://recall-warrant-printer.veithly.workers.dev)
[![Architecture](https://img.shields.io/badge/Architecture-Read-13201d?style=for-the-badge)](./docs/ARCHITECTURE.md)
[![License](https://img.shields.io/badge/License-MIT-a3e635?style=for-the-badge)](./LICENSE)

**Quick links:** [Live Worker](https://recall-warrant-printer.veithly.workers.dev) · [Architecture](./docs/ARCHITECTURE.md) · [Deployment](./docs/DEPLOYMENT.md) · [中文](./docs/zh/README.md)

</div>

---

## Why it matters

Recall notices turn messy fast. Store teams need to know which lots to pull, which lots to leave alone, and what proof they can hand to a manager after the label is printed. A paragraph summary is not enough because the next action is physical inventory movement.

Recall Warrant Printer treats the shelf label as a controlled artifact. Gemini extracts fields and plans the evidence lookup. Elastic MCP supplies cited recall, product, inventory, and aggregation proof. A deterministic validator blocks the hold packet unless the SKU, lot range, packet ID, and query hash agree.

| Question | Manual recall workflow | Recall Warrant Printer |
| --- | --- | --- |
| Can the operator act in one screen? | Notice, inventory, and proof live in different tools. | Notice, evidence, validator, and print queue sit in the same workbench. |
| Can the model print a wrong label? | A summary can be copied into a label by mistake. | Gemini can plan, but the validator owns print permission. |
| Can a manager replay the decision? | Proof is usually chat, email, or a spreadsheet trail. | Every hold packet carries Elastic document IDs, query hash, inventory diff, and mobile proof. |

## Product walk-through

<table>
  <tr>
    <td width="50%"><img src="./docs/screenshots/hero.png" alt="Hero and workbench" /></td>
    <td width="50%"><img src="./docs/screenshots/flow.png" alt="Elastic evidence packet" /></td>
  </tr>
  <tr>
    <td><b>1.</b> The lead opens one deployed Worker and clicks <b>Issue hold warrant</b>.</td>
    <td><b>2.</b> Elastic evidence becomes the print gate: packet, query hash, affected count.</td>
  </tr>
  <tr>
    <td width="50%"><img src="./docs/screenshots/mobile.png" alt="Mobile proof handoff" /></td>
    <td width="50%"><img src="./docs/ui-mockups/03-mobile-first-run.png" alt="Mobile first-run mockup" /></td>
  </tr>
  <tr>
    <td><b>3.</b> The HOLD packet keeps the same ID across desktop proof and shelf handoff.</td>
    <td><b>4.</b> A manager scans the label and sees the replayable warrant on mobile.</td>
  </tr>
</table>

The final submission video was recorded from the live deployed product and rendered as `pitch/recording/pitch-demo-combined-final.mp4` in the local submission package. Devpost requires a YouTube, Vimeo, or Youku URL, so the uploaded video URL belongs in the Devpost form and local `SUBMISSION.md`.

## How it works

```mermaid
flowchart LR
  notice["Recall notice"] --> ui["Next.js workbench"]
  ui --> gemini["Gemini extraction + tool plan"]
  gemini --> elastic["Elastic MCP evidence"]
  elastic --> validator["Deterministic warrant validator"]
  validator --> hold["HOLD packet + shelf label"]
  hold --> mobile["Mobile proof route"]
```

| Layer | Choice | Why |
| --- | --- | --- |
| Agent brain | Gemini through a server route | Extracts bounded recall fields and proposes the evidence plan. |
| Partner proof | Elastic MCP / Elasticsearch | Supplies cited evidence, packet IDs, and query hash used by the validator. |
| Gate | TypeScript validator | Keeps label permission deterministic and reviewable. |
| UI | Next.js App Router, Tailwind, Radix, lucide-react | Dense workbench layout for repeated recall review. |
| Deployment | Cloudflare Workers with OpenNext | Public URL, fast smoke tests, and server-only secrets. |

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:4387`, then click **Issue hold warrant**.

For a deployed smoke test:

```bash
DEPLOYED_URL=https://recall-warrant-printer.veithly.workers.dev npx playwright test tests/deployed-smoke.spec.ts --reporter=list
```

## Bounty fit

| Requirement | Evidence in this project |
| --- | --- |
| Move beyond chat | The product changes print permission and creates a shelf hold artifact. |
| Multi-step mission | Extract notice, collect partner evidence, validate lot/SKU, issue hold, hand off mobile proof. |
| Partner MCP | Elastic MCP is part of the label gate. Removing it removes the warrant mechanism. |
| Google Cloud / Gemini | Gemini extracts recall risk and drafts the bounded evidence plan. |
| Design | The first screen is an operations workbench, not a chat box or generic dashboard. |

## Repository layout

```text
src/app/                 Next.js routes and API handlers
src/components/          Workbench shell, proof UI, reusable primitives
src/lib/                 Gemini client, recall data, storage, validator
tests/                   Playwright deployed smoke tests
docs/                    Architecture, deployment, screenshots
wrangler.jsonc           Cloudflare Worker configuration
open-next.config.ts      OpenNext adapter configuration
```

## Security boundary

- Server-only keys stay in Worker secrets or local `.env.local`.
- Browser code never receives Gemini or Elastic credentials.
- The validator owns label permission. Gemini output is treated as a plan, not authority.
- The demo data is deterministic so judges can replay the same proof path.

## Status

Live: [recall-warrant-printer.veithly.workers.dev](https://recall-warrant-printer.veithly.workers.dev)

Built for the Google Cloud Rapid Agent Hackathon.
