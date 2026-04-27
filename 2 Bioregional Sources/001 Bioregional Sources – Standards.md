## Purpose

Bioregional **Sources** are bibliography-style notes: one `.md` file per source, YAML frontmatter for stable metadata, optional long body (transcript, clipped article, or text converted from PDF).

There are two **categories** of source (see `source_category` below):

- **Case study** — Primarily supports a specific **organization** profile; `related_organizations` is the main relation.
- **Theme / pattern reference** — Primarily supports **ontology** themes (e.g. systemic bioregional finance, governance, landscape portfolios); descriptions are **longer and richer**, and relations lean on **tags/patterns** as well as or instead of organizations.

---

## Frontmatter

### Case-study-oriented source (default)

```
---
type: bioregional_source
source_category: case_study
source_title: Source Title Here
link: https://url.here
published_date: YYYY-MM-DD
author:
  - [[Org Name]]
  - Plain-text Author Name

description: >
  Concise description, ~140–220 characters: what the source is, why it matters for the linked org(s).

related_organizations:
  - [[Org Name]]

related_ontology_slugs: []
---
```

Omit `related_ontology_slugs` or leave empty when nothing is tagged yet.

### Theme- or pattern-oriented source

Use when the material is mainly for **cross-cutting** reading (reports, toolkits, policy briefs, landmark essays) rather than a single org case file.

```
---
type: bioregional_source
source_category: theme_reference
source_title: Source Title Here
link: https://url.here
published_date: YYYY-MM-DD
author:
  - [[Org Name]]
  - Institution or author string

description: >
  Longer, richer description (roughly 400–900 characters, or multiple short paragraphs in a folded block).
  Summarize thesis, audience, methods, and why it matters for bioregional / pattern-level work—not only a one-line tagline.

related_organizations: []

related_ontology_slugs:
  - Finance_Assesments
  - Governance_Design
---
```

- **`related_ontology_slugs`** — Tag tokens **without** `#`, matching `Patterns Schema` / org YAML `patterns:` naming. Human- or AI-suggested, **human-confirmed** before you treat them as canonical.
- **`related_organizations`** — Optional; use when a theme source still has a clear primary org sponsor.

### Field reference

| Field | Required | Notes |
| ----- | -------- | ----- |
| `type` | Yes | Always `bioregional_source` for this folder. |
| `source_category` | Recommended | `case_study` \| `theme_reference`. If omitted, treat as `case_study` when `related_organizations` is non-empty; otherwise decide explicitly when cleaning older files. |
| `source_title` | Yes | Display title. |
| `link` | Usually | Canonical URL; empty only for offline-only files—then use a stable note title and document storage location in the body. |
| `published_date` | If known | `YYYY-MM-DD`. |
| `author` | If known | Wikilinks and/or plain strings. |
| `description` | Yes | **Short** for `case_study`; **detailed** for `theme_reference` (scope, arguments, use cases). |
| `related_organizations` | For case studies | Wikilink list; can be empty for pure theme sources. |
| `related_ontology_slugs` | Optional | For theme sources and for case-study sources that also map cleanly to tags. |

---

## Content

If needed (transcript, website clip, or document converted from PDF), put **full text** in the body below the closing `---`. Reformat **minimally** for readability (headings, lists) **without** summarizing away factual content.

**PDFs and office docs:** Prefer a **Markdown conversion** step so the body is diffable and AI-friendly; keep the original file in your archive and reference it in the note if useful.

---

## AI-assisted intake (optional)

When generating or completing frontmatter from a full text:

1. Fill `source_category` from intent (org-specific evidence vs thematic bibliography).
2. Draft `description` to the **length and depth** appropriate for that category.
3. Propose `related_ontology_slugs` from a closed list (Patterns Schema); **human review** before locking.
4. Preserve `link` and dates from the document or landing page when available.

---

## Notion parity

Mirror `source_category` (or equivalent **Select**), **long description**, and relations to **Organizations** and **Ontology** as your **Sources** database schema allows. Theme sources should be filterable and visible on **pattern/tag** pages via **Sources** linked views.
