# Product

## Register

product

## Users

Warehouse recall leads, store recall leads, and recall operations managers use Recall Warrant Printer while a real recall notice is in front of them and inventory may still be sellable. Their job is to convert one ambiguous notice into exact shelf holds, labels, and a proof packet without over-pulling safe lots.

## Product Purpose

Recall Warrant Printer verifies one recall notice before printing shelf hold labels in 60 seconds. It exists to make a physical inventory action depend on cited evidence: Gemini extracts the risk, Elastic proves exact lot/SKU matches, and a deterministic validator blocks HOLD state and label output until the warrant is valid.

## Brand Personality

Authoritative, fast, proof-bound.

The voice is operational and plain. It should feel like a serious warehouse recall station: direct enough for a busy lead, transparent enough for an operations manager, and memorable enough for a judge to repeat.

## Anti-references

Do not look like a chatbot prompt, a passive analytics dashboard, an upload-summary compliance page, a generic AI gradient SaaS landing page, an Elastic search result page with a print button, or a broad recall management suite.

## Design Principles

1. Lead with the work object: the recall notice, inventory rows, and print queue should appear before abstract explanation.
2. Make evidence structural: Elastic document IDs, query hash, and aggregation must sit between the notice and the label.
3. Show state honestly: ACTIVE, MATCH_REVIEW, WARRANT_READY, BLOCKED, and HOLD should be readable without color alone.
4. Keep the operator in flow: one primary action, dense but organized panels, keyboard-friendly review controls.
5. Treat replay as proof, not theater: replay state must be visibly marked and use the same validator path.

## Accessibility & Inclusion

Target WCAG AA. State is communicated through labels, icon text, and aria-live regions, not color alone. Motion is restrained to state changes and has a reduced-motion fallback. The mobile proof route is read-only, high contrast, and usable in a store aisle.
