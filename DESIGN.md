# Design

## Visual Lane

Operational-dashboard emergency operations workbench.

## Scene Sentence

A warehouse recall lead is standing at a shared ops terminal under hard overhead light, with a notice on the left, evidence in the middle, and a label queue that stays locked until the warrant is valid.

## Color Strategy

Restrained product UI. The surface stays close to pure white and graphite so the amber warrant accent can carry urgency without turning the app into a brown/orange theme.

```css
:root {
  --bg: oklch(0.995 0 0);
  --surface: oklch(0.972 0.006 250);
  --ink: oklch(0.172 0.018 255);
  --muted: oklch(0.474 0.025 255);
  --primary: oklch(0.704 0.155 65);
  --accent: oklch(0.496 0.105 210);
  --danger: oklch(0.56 0.18 31);
  --success: oklch(0.52 0.13 155);
}
```

## Typography

Use a single product sans family for UI trust and density. Use `Geist Sans` through `next/font` when available, with a system fallback. Evidence hashes and IDs use `Geist Mono`.

## Components

Buttons use one shape rule: 8px radius, no pill buttons except compact status badges. Panels are bordered work surfaces, not decorative floating cards. Tables use fixed row height, strong status pills, and persistent evidence chips.

## Motion

Motion is state feedback only: evidence zipper progression, validator row recalculation, inventory status flip, and label entering the print queue. Durations stay between 150ms and 260ms; reduced motion keeps instant state swaps.

## Source Markers

Top product shells use `data-visual-lane="operational-dashboard emergency operations workbench"` and `data-hero-composition="recall notice left, locked evidence zipper center, empty print queue right, active inventory strip below"`.
