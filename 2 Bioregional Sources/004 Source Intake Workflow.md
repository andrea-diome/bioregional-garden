## Purpose

This document defines the **admin workflow** for adding new bioregional **Sources** to the BIOGAR knowledge base: how a URL or artifact moves from capture → review → a committed note in `2 Bioregional Sources/`, aligned with:

- [`001 Bioregional Sources – Standards.md`](001%20Bioregional%20Sources%20%E2%80%93%20Standards.md) — YAML shape, `source_category`, body rules (including PDFs / transcripts).
- [`002 Source Selection Criteria Report.md`](002%20Source%20Selection%20Criteria%20Report.md) — rubric for what counts as a strong source.
- [`003 Candidate Sources - Notion + Telegram.md`](003%20Candidate%20Sources%20-%20Notion%20+%20Telegram.md) — optional queue / weak leads list.

**Scope of this doc:** process and conventions only. **No scripts are specified for implementation here**; when tooling exists, it should follow the same handoff style already used for organization notes (see [`Commands/REWRITE_WORKFLOW.md`](../Commands/REWRITE_WORKFLOW.md) and [`Commands/create-org-note.js`](../Commands/create-org-note.js): mechanical prep + human/AI reasoning in Cursor + human confirmation).

---

## Who this is for

The three **Bioregional Garden** admins, working from a **cloned repo** (Cursor, OpenCode, or similar) plus Obsidian (clipper) and a shared Telegram chat for link drops.

---

## End state (what “done” looks like)

One new Markdown file under `2 Bioregional Sources/` with:

- Valid frontmatter per `001` (`type: bioregional_source`, `source_category`, `source_title`, `link`, `published_date` when known, `author`, `description`, `related_organizations` / `related_ontology_slugs` as appropriate).
- Optional **body** below the closing `---`: full clipped article, **Markdown converted from PDF**, or **video transcript**, per `001` (minimal reformatting; do not strip factual content).
- **Traceability:** canonical `link` when the artifact is online; if offline-only, `link` may be empty with storage location documented in the body (`001` field reference).
- **Human-confirmed** `related_ontology_slugs` when used (`001`: suggest → **human-confirmed** before canonical use).

---

## The pipeline (8 stages, 2 human checkpoints)

```mermaid
flowchart TD
  subgraph capture [1_Capture]
    A1[Admin_URL_in_Cursor]
    A2[Obsidian_Web_Clipper_MD]
    A3[Telegram_link_drop]
    A4[CSV_or_batch_rows]
  end
  capture --> N["2_Normalize_dedupe_classify"]
  N --> AcqW["3a_Webpage_to_MD"]
  N --> AcqP["3b_PDF_to_MD_TBD"]
  N --> AcqV["3c_Video_to_transcript_TBD"]
  N --> AcqD["3d_GDoc_or_other_to_MD"]
  AcqW --> Rub["4_Rubric_check_vs_002"]
  AcqP --> Rub
  AcqV --> Rub
  AcqD --> Rub
  Rub --> H1{"5_Checkpoint1_admin_keep_or_drop"}
  H1 -->|accept| Draft["6_Draft_per_001_orgs_patterns"]
  H1 -->|reject| RejLog["Reject_log_or_003_weak_leads"]
  Draft --> H2{"7_Checkpoint2_admin_review_edit_confirm"}
  H2 -->|confirm| Commit["8_Save_to_2_Bioregional_Sources_commit"]
  H2 -->|revise| Draft
```

### Stage 1 — Capture

A **candidate** enters the system. Nothing is canonical yet.

| Channel | Typical input | Notes |
| ------- | --------------- | ----- |
| Cursor / CLI (future) | URL string | Primary path once scripted. |
| Obsidian Web Clipper | `.md` with clipped HTML→MD | Often **skips** acquire (Stage 3) if the clip is already the artifact; still run normalize + dedupe. |
| Telegram | URL in chat | Requires a **harvester** (open decision): bot, periodic export, or manual paste into intake. |
| CSV / batch | Rows with `url`, `title`, etc. | Same pipeline per row; dedupe by normalized URL. |

**Principle:** every channel should land the same **staging metadata** (canonical URL, content type, raw or converted text pointer) before Stage 4.

### Stage 2 — Normalize

- Resolve redirects; strip obvious tracking query params where safe.
- **Dedupe** against (a) existing `2 Bioregional Sources/*.md` (`link` in frontmatter) and (b) [`003 Candidate Sources - Notion + Telegram.md`](003%20Candidate%20Sources%20-%20Notion%20+%20Telegram.md) (and any future queue file).
- **Classify** content type: `web` | `pdf` | `video` | `gdoc` | `audio` | `other`.

### Stage 3 — Acquire (text for the rubric + draft)

Produce a **staging artifact**: text (Markdown) that Stages 4–6 can read. This is where **PDFs** and **videos** need explicit handling (see [Hard inputs](#hard-inputs-pdfs-videos-and-other-awkward-artifacts)).

- **Web:** readability-style MD, clipper output, or pasted content.
- **PDF:** Markdown conversion for body + rubric (`001`: prefer MD so the repo stays diffable and AI-friendly).
- **Video:** transcript (and optional short synopsis) as the basis for rubric + body (`001`: transcript-like body allowed).
- **Google Doc / Office:** export or convert to MD where possible; private docs → admin downloads and attaches locally (document in body per `001`).

### Stage 4 — Rubric check (against `002`)

Using the staging artifact + URL + any obvious metadata, evaluate against [`002 Source Selection Criteria Report.md`](002%20Source%20Selection%20Criteria%20Report.md):

- **Traceability (required):** stable URL (or stable intermediate + clear canonical link), identifiable publisher/author, date known or inferable.
- **Place-based relevance, actionability, mechanisms/patterns, transferability, credibility** — score qualitatively; prefer sources that do well on **≥4** checklist items **and** always satisfy traceability (`002`).

**Verdict buckets (for admin readability):**

| Verdict | Meaning |
| ------- | ------- |
| **Clear yes** | Traceability satisfied; strong fit for org case and/or pattern work; proceed to draft. |
| **Unsure** | Missing metadata, thin evidence, unclear place anchor, or paywall/OCR issues — list **reasons** and what would resolve uncertainty. |
| **Clear no** | Fails traceability or is out of corpus scope (e.g. social-only, generic blog with no evidence density — see `003` weak-candidate examples). |

**Structured output (for human + future automation):** verdict, bullet “matched criteria”, bullet “gaps”, suggested `source_category` (`case_study` vs `theme_reference`), suggested `related_organizations` (names only at this stage), suggested `related_ontology_slugs` (candidates from [`5 Patterns/Patterns Schema.md`](../5%20Patterns/Patterns%20Schema.md) only).

**LLM / tooling:** rubric reasoning may use a **paid token sink** (provider TBD — see [Open decisions](#open-decisions)). Until that exists, admins apply `002` manually or paste into Cursor with this doc as context.

### Stage 5 — Human checkpoint 1 (keep / drop)

Admin reads the Stage 4 output and decides:

- **Proceed** → Stage 6.
- **Stop** → record under **Weak candidates / leads** in `003` or a dedicated reject log (path TBD — [Open decisions](#open-decisions)).

### Stage 6 — Draft (per `001`)

Produce a **full proposed note**:

- Correct `source_category` and description length (`001`: short for `case_study`, richer for `theme_reference`).
- `link`, `published_date`, `author` from the artifact or landing page when known.
- **Body:** clipped article, MD-from-PDF, or transcript — minimal structural cleanup only (`001`).

### Stage 7 — Human checkpoint 2 (review / edit / confirm)

Admin reviews in Cursor diff view (or Obsidian):

- Fix titles, dates, authors.
- **Confirm or edit** every `[[Organization Name]]` wikilink against a real file under `4 Bioregional Organizations/` (filename = note title).
- **Confirm** `related_ontology_slugs` against `5 Patterns/Patterns Schema.md` (`001`: human-confirmed before canonical).

**Do not auto-create new org notes from sources.** If the source implies a new org, run the separate org-intake path (e.g. [`Commands/create-org-note.js`](../Commands/create-org-note.js) when starting from an existing source file, or create the org note through your org workflow) **before** or **after** locking `related_organizations`.

### Stage 8 — Commit

- Save the final `.md` into `2 Bioregional Sources/` with the repo’s filename convention (TBD — [Open decisions](#open-decisions)).
- Remove the URL from the “strong candidates” section of `003` if it was queued there; update deduping note if needed.
- Commit message: include **source title** + **canonical URL** (or “offline: …”).

---

## Hard inputs: PDFs, videos, and other awkward artifacts

`001` already states **where** this content lives: in the **body** below `---`, with **PDFs/office docs** preferably converted to Markdown for diffs and AI use; keep originals in archive if useful and reference in the note.

### PDFs

**Goal:** MD body good enough for (a) rubric check, (b) citation-ready quotes/facts in org notes.

**Design choices (TBD — [Open decisions](#open-decisions)):**

- Local CLI (e.g. text extraction, layout-aware converters) vs API / LLM-with-vision for complex layouts.
- OCR path for scanned PDFs.
- Whether originals live only outside the repo, in a gitignored archive, or in a committed `assets/` tree.
- Max size / page count before “abstract + URL only” degradation.

### Videos

**Goal:** **Transcript** (required for rubric + body); optional one-paragraph synopsis.

**Design choices (TBD):**

- Fetch audio (e.g. hosted video platforms) vs admin-supplied file.
- **Captions/subtitles** when available (fast path) vs full **transcription** (Whisper-class tool, local or API).
- Languages in scope (e.g. Catalan, Spanish, English) — tool must support them.
- Speaker labels / diarization — optional for v1.

### Other awkward cases

| Case | Guidance |
| ---- | -------- |
| Paywalled / login-only | Prefer clipper while logged in; else URL + abstract + “manual extract required” in staging. |
| JS-heavy / SPA pages | Clipper or “print to PDF → PDF path” may be needed. |
| Social-only (Instagram, X, …) | Treat as **weak** per `003`; upgrade only if admin attaches a durable artifact (PDF, article, transcript). |
| Duplicate URL, different titles | Normalize URL; one canonical note; merge aliases in description if helpful. |

---

## Org and pattern linking (Stage 6–7)

### Organizations (`related_organizations`)

- Wikilink to notes under [`4 Bioregional Organizations/`](../4%20Bioregional%20Organizations/).
- Match on **exact note title** / filename; maintain an optional **alias table** (future) if names drift (“ASR” vs “Alliance for Scotland's Rainforest”).
- If the source mentions orgs **not** in the folder: either omit `related_organizations`, link the closest parent org, or schedule **org creation** separately — do not invent org files from thin air in the source draft step.

### Patterns (`related_ontology_slugs`)

- Use tokens **without** `#`, from [`5 Patterns/Patterns Schema.md`](../5%20Patterns/Patterns%20Schema.md) only.
- AI may **suggest**; admin **confirms** in checkpoint 2 (`001`).

---

## Files and folders this workflow touches

| Location | Role |
| -------- | ---- |
| `2 Bioregional Sources/*.md` | Canonical source notes. |
| `001 Bioregional Sources – Standards.md` | Schema + body rules. |
| `002 Source Selection Criteria Report.md` | Rubric. |
| `003 Candidate Sources - Notion + Telegram.md` | Queue / weak leads / deduping notes. |
| `4 Bioregional Organizations/*.md` | Org wikilink targets. |
| `5 Patterns/Patterns Schema.md` | Allowed ontology slugs. |
| `Bioregional Sources Database.base` | Obsidian Base over `2 Bioregional Sources/` (views). |
| `Commands/*` | Existing org-intake handoff pattern to mirror for sources later. |
| Staging dir (TBD) | Optional: gitignored inbox for raw PDFs / audio before commit. |

---

## Future automation (non-binding)

When scripts exist, prefer the **same pattern as org intake**:

1. Script or command: normalize URL, classify type, fetch or convert to staging MD, write a small context JSON (like `.create-org-context.json`).
2. **Human or LLM** in Cursor: rubric verdict + full draft note from staging artifact.
3. Human: checkpoint 2 + commit.

Provider for step 2 is an [Open decision](#open-decisions).

---

## Open decisions

Fill this table as a team before building automation. **No choice is fixed in this document.**

| ID | Decision | Options / notes | Chosen (fill later) |
| -- | -------- | ----------------- | ------------------- |
| O1 | **LLM “sink”** for rubric + drafting | Pay-per-token vendor; API keys; data handling policy (URLs + PDF text sent to API). | |
| O2 | **PDF → Markdown toolchain** | Local CLI vs hosted API vs hybrid; OCR for scans; quality bar. | |
| O3 | **Video → transcript toolchain** | Captions-first vs always transcribe; local Whisper vs API; diarization yes/no. | |
| O4 | **Telegram ingestion** | Live bot vs periodic JSON export (as used for `003`) vs manual “paste URL into command”. | |
| O5 | **Staging directory** | Path under repo; gitignored or not; retention policy. | |
| O6 | **Reject / weak-lead log** | Only `003` “Weak candidates” vs separate `005-…md` or log file. | |
| O7 | **Filename convention** for new sources | Freeform title vs prefix (`YYYY-`, `ORG -`, etc.). | |
| O8 | **Multi-admin git practice** | Branch per intake vs shared branch; PR required or direct push; who resolves conflicts on `003`. | |

---

## Related internal docs

- [`Commands/SOURCE_LINKING_GUIDE.md`](../Commands/SOURCE_LINKING_GUIDE.md) — how facts in **org** notes link back to source URLs (downstream of this workflow). *(That guide sometimes references another vault’s folder names; in BIOGAR, canonical source notes live under `2 Bioregional Sources/`.)*
- [`Commands/REWRITE_WORKFLOW.md`](../Commands/REWRITE_WORKFLOW.md) — org rewrite handoff pattern to mirror for sources later.

---

## Alignment with existing standards (review checklist)

Use this when editing this workflow or when implementing scripts later.

- **`001`:** Final notes use `type`, `source_category`, `source_title`, `link`, `published_date`, `author`, `description`, `related_organizations`, `related_ontology_slugs` — not legacy `Link` / `Published Date` spellings. Body rules (PDF → MD, transcripts, minimal reformat) match `001` Content section.
- **`002`:** Stage 4 maps directly to the six checklist areas plus the quick two-question rule; “clear no” includes failing traceability.
- **`Commands` handoff:** Future source tooling should mirror [`Commands/create-org-note.js`](../Commands/create-org-note.js): resolve paths from repo root, emit a small JSON context file for Cursor, print a paste-ready next-step block — LLM reasoning stays in Cursor until **O1** is decided otherwise.

---

## Changelog

- **2026-04-29** — Initial workflow design (plan implementation; design-only, no scripts).
