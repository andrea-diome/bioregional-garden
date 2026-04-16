# Activity Blocks Reference

## Purpose
This document defines the **Activity Blocks** pattern adopted for case studies and synthesis pages. The goal is to preserve narrative flow in source documents while enabling high‑precision extraction and recomposition elsewhere (e.g., pattern pages) using DataviewJS.

---

## Core Idea
An *activity* is authored as normal prose, but its **boundaries and metadata are declared invisibly** using an HTML comment block placed immediately under a section heading.

> “This paragraph is an activity. I am explicitly marking its boundaries and metadata, even if the reader never sees it.”

The structure lives **outside the prose**. DataviewJS later reconstructs and reuses the activity content by reading these hidden markers.

---

## Why This Approach
This pattern aligns with:
- **Scholarly markup** (separating structure from presentation)
- **XML / TEI** traditions (semantic annotation layered over text)
- **Semantic publishing** (content is addressable, queryable, and recomposable)

**Benefits**
- High precision extraction (exact paragraphs, not whole notes)
- Clean, essay‑like case studies (no embeds, tables, or callouts)
- Long‑term leverage (scales to many cases and patterns)
- Publish‑safe (invisible metadata; graceful degradation)

**Trade‑off**
- Slightly more authoring ceremony
- Requires DataviewJS for reconstruction

---

## Canonical Activity Block Structure

### Authoring Pattern (inside a case study)

```markdown
### Monitoring, Evaluation, and Learning

<!--
activity:
  id: accion-serrana-monitoring-evaluation-learning
  patterns:
    - Monitoring_and_Assessment
    - Measure_What_Matters_for_Life
-->

A robust monitoring system ensures transparency and scientific rigor across all restoration work...
```

### Key Rules
- The HTML comment **must immediately follow** the section heading
- The prose that follows belongs to the activity **until the next heading of the same or higher level**
- The comment is **not rendered** in preview or publish output

---

## Metadata Fields (Minimum Viable Set)

Required:
- `id` — stable, unique identifier (kebab‑case recommended)
- `patterns` — list of pattern identifiers this activity exemplifies

Optional (add only if needed):
- `maturity` (e.g., pilot | operational | scaled)
- `scale` (e.g., local | bioregional | network)
- `timeframe`
- `methods`
- `metrics`

> Keep metadata minimal. Add fields only when you have a concrete query or synthesis need.

---

## Reconstruction (Conceptual)
DataviewJS scans notes, locates `<!-- activity: ... -->` blocks, and:
1. Parses metadata
2. Extracts the associated prose block
3. Reassembles activities on other pages (e.g., pattern pages)

This allows **essay‑like synthesis pages** that read naturally rather than as tables or dashboards.

---

## Where Activity Blocks Are Used

### Case Studies
- Activities remain inline
- Narrative flow is preserved
- No visible structure or UI artifacts

### Pattern Pages
- Activities are selectively rehydrated by pattern
- Grouped by case study or theme
- Rendered as flowing prose, not tables

---

## What This Is *Not*

- Not atomic notes per activity
- Not callouts or embeds
- Not a database table
- Not visible markup

Those approaches reduce narrative quality or increase maintenance burden.

---

## Authoring Do / Don’t

**Do**
- Write activities as normal prose
- Use stable IDs
- Keep pattern identifiers consistent
- Place metadata comments immediately after headings

**Don’t**
- Put presentation logic in frontmatter
- Split activities into separate notes prematurely
- Use tables or embeds in case studies
- Over‑model metadata without a clear use case

---

## When to Reconsider This Pattern
Consider migrating to separate activity notes **only if**:
- Activities become first‑class objects with their own lifecycle
- You need activity‑to‑activity comparison at scale
- Activities accumulate extensive metadata independent of cases

Until then, Activity Blocks provide the best balance of clarity, power, and publishability.

---

## Summary
Activity Blocks use **invisible semantic markup** to give you:
- Precision without clutter
- Essays that stay readable
- Queries that stay powerful

They trade a small amount of complexity for **long‑term structural leverage**, which is appropriate for a growing, published knowledge base.

