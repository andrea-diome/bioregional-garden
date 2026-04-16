# Obsidian → Notion: migration plan (Bioregional Observatory)

## 1. What this is for

We’re working toward **federated bioregional knowledge commons**—a place where place-based learning can be discovered, compared, and cared for across biocultural contexts. A big piece of that is **secondary research**: structured notes drawn from public sources—organizations, case-study narratives, a curated **Sources** bibliography, and an **ontology** of patterns and tags so people can see what kinds of work show up where.

**This migration** is about landing that work in Notion as the **database layer** for that knowledge base, so collaborators can **browse on a map, filter by pattern, and link things together** without copying the same prose into three different files.

**End state:** Notion becomes the main place to **browse and collaborate**; Obsidian can stay where you **write or archive** if that still suits you.

If you’re the one doing the migration: you don’t need to memorize every table below—**§2** is the map of vault → Notion, **§3** is how to generate the export files, **§4** is import and wiring in Notion, and **§5** is the **later** **Sources** expansion (theme/pattern materials, full text, Ontology links)—**after** the first setup, not a blocker for **§3.7** / initial import. Follow **§4** in order once your files are ready.

---

## 2. Data structures

### 2.1 Current structure (Obsidian vault)


| Piece                       | Where                           | What it is                                                                                                                                                                                                                                                                                                                                         |
| --------------------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sources**                 | `2 Bioregional Sources/`        | One `.md` per source. YAML: `bioregional_source`, `source_title`, `link`, `published_date`, `author`, `description`, `related_organizations` (see `1 Data Standards/Bioregional Sources – Standards.md`). Optional long body (transcript, etc.).                                                                                                   |
| **Organizations**           | `4 Bioregional Organizations/`  | One file per org; filename = org name. YAML: `id`, `type`, `category`, `website`, `description`, `place`, `location`, `patterns`, `network-affiliation`, `status`, … Body = case study narrative, often `## Activities` with `###` subsections tagged `#Ontology_Tag`. Status in `1 Data Standards/Bioregional Organizations – Editing Status.md`. |
| **Pattern taxonomy**        | `5 Patterns/Patterns Schema.md` | Ontology reference table (patterns and tags).                                                                                                                                                                                                                                                                                                      |
| **Pattern cluster pages**   | `5 Patterns/*.md` (numbered)    | Intro + ontology table + (today) **duplicated** org lists and **## Activities (by organization)** excerpts copied from org notes.                                                                                                                                                                                                                  |
| **Activities (conceptual)** | Inside org `.md` only           | Each activity is a `###` block with body + tags—not a separate file.                                                                                                                                                                                                                                                                               |


---

### 2.2 Target structure (Notion)

You’ll end up with **four linked databases**, **no separate Home page**—the **workspace landing** is the **Organizations** database in **Map** view—plus **About** and **Using the Observatory** pages, optional database hub pages, and a simple **in-page navigation** pattern. **Put the data in first** (import), then **validate the org map and place data** (**§4 Step 2**), then finish org pages and relations, then **database blurbs, About, Using, and nav**—see **§4 Step 7**.


| Element                   | Kind                         | Purpose / notes                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Ontology**              | **Database**                 | **Hierarchical:** **patterns** (parents) and **tags** (children) are **both** rows. Import from `Export/patterns_ontology_export.csv`. Properties and page bodies per **§4 Step 6**.                                                                                                                                                                                                                                                                                     |
| **Organizations**         | **Database**                 | One row per org. `Export/bioregional_organizations_export.csv` carries **all YAML fields** as columns (**except** `status`—keep editorial status in Obsidian) plus `title`, `background_section`, `vision_legacy_section`, `source_file`. Map to properties; relations → Ontology (tags) from `patterns`. **Map** view + place validation + default landing (**§4 Step 2**). Page body: Background + Activities Feed + Vision and Legacy + Sources view (**§4 Step 3**). |
| **Sources**               | **Database**                 | One row per **unique URL** (`Export/bioregional_sources_export.csv` dedupes by `link`—**§3.7**). Title, URL, dates, Authors, description, **Relation → Organizations**; first import = YAML metadata as exported (full bodies optional). After setup, **§5** expands scope to **theme/pattern** sources, richer descriptions, **Relation → Ontology**, and full-text / PDF→Markdown intake. Merge **§5** CSV batches when you run that phase.                            |
| **Activities**            | **Database**                 | One row per `###` activity (**case-study orgs** in Editing Status—**§3.6**). **Title**, **Description**, relations → **Ontology** tag rows, **Organization**, **Order**.                                                                                                                                                                                                                                                                                                 |
| **Landing**               | **Organizations → Map**      | Set up and checked in **§4 Step 2** (map view, pins, default open).                                                                                                                                                                                                                                                                                                                                                                                                      |
| **About**                 | **Page**                     | **Bioregioning**, **BKC / Observatory** story, scope, credits, caveats. **Copy spec:** **§4 Step 7**.                                                                                                                                                                                                                                                                                                                                                                    |
| **Using the Observatory** | **Page**                     | Reader guide: databases, map, Feeds, relations, reading order, limitations. **Copy spec:** **§4 Step 7**.                                                                                                                                                                                                                                                                                                                                                                |
| **In-page navigation**    | **Pattern** (not a database) | On **About**, **Using the Observatory**, the **Organizations** (map) landing context, and hub pages: **one row of links** under the title—e.g. **Organizations (map)** · **About** · **Using the Observatory** · (hubs as you define). **§4 Step 7**.                                                                                                                                                                                                                    |


---

### 2.3 What changes when you migrate


| From (vault habit)                                                                                | To (Notion)                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pattern files with pasted **Activities (by organization)** excerpts and long `[[wiki]]` org lists | **Linked Activities views** (Feed) filtered by cluster/tag—**no** duplicated excerpts.                                                                                                              |
| `[[wiki links]]` in YAML as strings                                                               | **Relation** fields—you’ll resolve links across databases (**§4 Steps 4–6**). `Export/organization-body-wikilinks.md` inventories `[[…]]` / `![[…]]` / other embeds in org **bodies** (**§3.8**).   |
| Everything in one org `.md`                                                                       | **Organizations** metadata (CSV) + `background_section` / `vision_legacy_section` for case-study orgs (**§3.5**); **~60+** metadata-only; **Activities** in DB + **Feed** per org (**§4 Step 3**).  |
| Activities only under org notes                                                                   | `Export/bioregional_organization_activities_export.csv` (**case-study orgs only**, **§3.6**) or add **Activities** rows manually in Notion; tags on **Activities** rows (not only org `patterns:`). |
| Full source transcripts in vault                                                                  | **Sources** in Notion = **metadata** from import only (no transcript workflow in this plan).                                                                                                        |


---

### 2.4 Quick definitions

These show up everywhere in the vault and in Notion cleanup:

- **YAML** — block at the top of `.md` between `---` lines.
- **Body** — everything below the closing `---`.
- **Relation** — Notion property linking to another database row.

---

## 3. Files & encoding

### 3.1 File package

All generated exports go under `**Bioregional Observatory/Export/`** (create the folder if missing). Canonical filenames (match what Cursor prompts write):


| File                                             | Role                                               |
| ------------------------------------------------ | -------------------------------------------------- |
| `patterns_ontology_export.csv`                   | Ontology database (patterns + tags)                |
| `bioregional_organizations_export.csv`           | Organizations database                             |
| `bioregional_sources_export.csv`                 | Sources database                                   |
| `bioregional_organization_activities_export.csv` | Activities database                                |
| `organization-body-wikilinks.md`                 | Working inventory for **§4 Step 4** (not imported) |


### 3.2 CSV conventions (all tabular exports)

- **UTF-8** encoding; **comma** as separator unless a field forces otherwise.
- **Quote** fields that contain commas, newlines, or double quotes (escape `"` as `""`).
- **List fields** (e.g. multiple patterns): use a stable delimiter in one column, e.g. `|` or `;`, and note it in your README.
- **Output location:** `**Bioregional Observatory/Export/`** using the filenames in **§3.1** so **§4 Step 1** import stays aligned. Cursor prompts below tell the agent to **replace** any existing file with the same name.

### 3.3 About `organization-body-wikilinks.md`

It lists `[[…]]` wikilinks, `![[…]]` image embeds, and **other embeds** (e.g. `<iframe>`) in **case-study org page bodies**—so you’re not hunting the vault when you wire Notion. **Path:** `Bioregional Observatory/Export/organization-body-wikilinks.md`. Use it in **§4 Step 4**.

---

### 3.4 `patterns_ontology_export.csv` (patterns + tags, one file)

**One CSV** for the whole **Ontology** database. Pattern and tag rows share the **same** columns; `row_type` (`pattern` | `tag`) and `parent_pattern_name` (empty for patterns; for tags, the parent pattern’s `name`) tell parent from child.

**Before generating this CSV**, finish an editorial pass in the vault / schema: **long descriptions** (and short/summary fields for cards, if you use them) should be in good shape for **both** patterns and tags—you’ll copy `long_description` into each row’s **page content** in **§4 Step 6**.

**Columns:**

- `name` — display title (Pattern: plain text from the reference table; Tag: token **without** `#`, e.g. `Habitat_Connectivity`)
- `slug` — stable id for import and org YAML `patterns:` matching (tags = token without `#`; patterns = slugified name, underscores, consistent with vault usage)
- `row_type` — `pattern` | `tag`
- `parent_pattern_name` — empty for patterns; for tags, must match the **pattern** row’s `name`
- `short_summary` — the **Description** cell from the **Ontology reference** table
- `long_description` — full narrative for the Notion **page body** from the `##` / `###` sections in the same file; should be complete before you import
- `sort_order` — integer: global order among **patterns** for pattern rows; **within parent pattern** for tag rows

**Cursor prompt (copy-paste and adjust paths):**

```text
Write outputs only to `Bioregional Observatory/Export/`. Use the filename given in the last step; if that file already exists there, replace it entirely.

Open Bioregional Observatory/5 Patterns/Patterns Schema.md.

1. Parse the markdown table under the heading "## Ontology reference" (columns: Ontology | Type | Description). Skip the header row.

2. Walk table rows from top to bottom once. Keep `current_pattern_name` (string, updated only when Type is Pattern).
   - If Type is `Pattern`: strip `**` from the Ontology cell → `name`. Set `row_type` = pattern, `parent_pattern_name` = empty, `current_pattern_name` = `name`. Build `slug` from `name` (e.g. replace spaces with underscores; match conventions used in org YAML for pattern slugs if ambiguous).
   - If Type is `Tag`: strip a leading `#` from the Ontology cell → `name` and `slug` (preserve underscores). Set `row_type` = tag, `parent_pattern_name` = `current_pattern_name` (must be non-empty).

3. For each table row, set `short_summary` = the Description cell (reference table).

4. For `long_description`, pull prose from the body of the same file *below* the Ontology reference table:
   - **Pattern:** Find the `##` heading whose title matches `name` (ignore `*`* in the table). Take all paragraphs **after** that `##` **until the first `###` under it** (pattern intro only—do not include tag subsections). If there is no `###` before the next `##`, take content until that next `##`.
   - **Tag:** Find the `###` heading for this tag (e.g. `### #Habitat_Connectivity` or `### Habitat_Connectivity`). Take all paragraphs until the next `###` or `##`.
   If no matching section is found, use the Description cell only (or duplicate `short_summary`).

5. `sort_order`: patterns = 1,2,3… in table order; tags = 1,2,3… within each pattern block (restart at each Pattern row).

6. Emit one CSV with columns exactly: name, slug, row_type, parent_pattern_name, short_summary, long_description, sort_order — header row once. UTF-8; quote fields containing commas, quotes, or newlines.

7. Write the file to `Bioregional Observatory/Export/patterns_ontology_export.csv`. If that file already exists in `Bioregional Observatory/Export/`, replace it entirely.
```

After **§4 Step 1** import, you’ll finish parent links, page bodies, Activities views, and any redundant columns in **§4 Step 6**.

---

### 3.5 `bioregional_organizations_export.csv`

**Columns:** Include **every top-level YAML field** from org frontmatter per `1 Data Standards/Bioregional Organizations – Standards.md`, **except omit `status`** (keep editorial status in Obsidian / Editing Status only). Also add `title` (page title = filename without `.md`), `source_file`, `background_section`, and `vision_legacy_section`.

**Canonical YAML-derived columns (no `status`):**


| Column                | Source                                                                         |
| --------------------- | ------------------------------------------------------------------------------ |
| `title`               | Filename without `.md` (Notion **Title**)                                      |
| `id`                  | YAML `id`                                                                      |
| `type`                | YAML `type`                                                                    |
| `category`            | YAML `category`                                                                |
| `website`             | YAML `website`                                                                 |
| `description`         | YAML `description`                                                             |
| `place`               | YAML `place`                                                                   |
| `location_lat`        | First element of YAML `location` array                                         |
| `location_lng`        | Second element of YAML `location` array                                        |
| `bioregional_context` | YAML `bioregional_context`                                                     |
| `activities`          | YAML `activities` — serialize list as pipe-separated values                    |
| `patterns`            | YAML `patterns` — pipe-separated slugs (no `#`)                                |
| `network_affiliation` | YAML `network-affiliation` — preserve text; pipe-separate list items if needed |
| `links`               | YAML `links` — pipe-separate URLs / entries                                    |


**Also:** `source_file` (relative path), `background_section`, `vision_legacy_section` (see below).

If any file defines **extra** top-level YAML keys beyond the list above, add a column for each (consistent header across the whole CSV; empty when absent).

`patterns` must match **Tag** rows in `patterns_ontology_export.csv` (`slug` column), not Pattern rows.

**Map / geocoding:** Notion’s **Map** view depends on how `**place`** (and any lat/lng columns you map) read after import. Use **clear, consistent place text** in the vault so **§4 Step 2** is mostly verification. If **many** pins fail after import, fix `**place` / `location` in bulk** here or in Obsidian, then re-export and re-import—see **§4 Step 2**.

`**background_section` / `vision_legacy_section` (case-study orgs only):**

- Use `1 Data Standards/Bioregional Organizations – Editing Status.md`: every organization under **### With Case Studies** has a case study (match by **file base name** = `Org Name.md`, after normalizing wiki links in the table—e.g. `[[7-Generation GTB]]` → `7-Generation GTB.md`).
- For those files only, extract markdown **below** the YAML frontmatter:
  - `background_section` — from `## Background` (inclusive) through the last line **before** `## Activities` (exclusive). Include `###` subheadings under Background. Omit `## Activities` and everything after from this column.
  - `vision_legacy_section` — from `## Vision and Legacy` (inclusive) through the last line **before** `## Sources` (exclusive). Include `###` subheadings. If `## Vision and Legacy` is missing, use empty.
- **Skip** `## Activities`, `## Sources`, and Dataview blocks—the **Activities** database and **Sources** relation are handled elsewhere.
- For orgs **not** in “With Case Studies,” set both columns to empty strings.

**Cursor prompt:**

```text
In this workspace:

1. Parse `Bioregional Observatory/1 Data Standards/Bioregional Organizations – Editing Status.md`. Under the heading `### With Case Studies`, read the markdown table: build a set `CASE_STUDY_ORGS` of organization base names. Each cell in the first column may look like `[[Name]]` or `[[path/to/Name]]`—take the display name after the last `/` if present, else the inner text; strip `[[` and `]]`; that string must match `4 Bioregional Organizations/<name>.md` (filename without `.md`).

2. Scan every `.md` file under `Bioregional Observatory/4 Bioregional Organizations/` (exclude the `Drafts/` subfolder). For each file:
   - Parse YAML between the first pair of `---` lines. **Do not** emit a `status` column. Emit **all other** top-level keys: `id`, `type`, `category`, `website`, `description`, `place`, `location` (split to `location_lat` / `location_lng`), `bioregional_context`, `activities`, `patterns`, `network-affiliation` (CSV header `network_affiliation`), `links`, plus any additional keys present in that file (widen the header row to the union of keys across all files).
   - Set `title` = filename without `.md`. Serialize YAML arrays as pipe-separated strings where noted above.
   - `source_file` = relative path.
   - Let `base =` filename without `.md`.
   - If `base` is NOT in `CASE_STUDY_ORGS`: set `background_section` and `vision_legacy_section` to empty.
   - If `base` IS in `CASE_STUDY_ORGS`: read the markdown BODY (after YAML). Extract:
     - `background_section`: from the line starting with `## Background` through the line before `## Activities` (include `## Background` and all `###` subsections; exclude `## Activities`).
     - `vision_legacy_section`: from the line starting with `## Vision and Legacy` through the line before `## Sources` (include `## Vision and Legacy` and all `###` subsections). If `## Vision and Legacy` is absent, empty string.
   - Do not include `## Activities`, `## Sources`, or content after `## Sources` in either column.

3. Output one CSV row per org file. UTF-8; quote fields that contain commas, quotes, or newlines. Header = union of all columns (canonical list + extras + `background_section` + `vision_legacy_section`).

4. Write the file to `Bioregional Observatory/Export/bioregional_organizations_export.csv`. If that file already exists in `Bioregional Observatory/Export/`, replace it entirely.
```

Iterate the column list to match §2.2 and your Notion property plan.

---

### 3.6 `bioregional_organization_activities_export.csv`

**Scope:** **Case-study organizations only**—same set as `background_section` / `vision_legacy_section` in **§3.5**: names under **### With Case Studies** in `Bioregional Organizations – Editing Status.md`. **Do not** emit activity rows for orgs outside that list.

**Columns (example):** `organization_title`, `order`, `title`, `description`, `ontology_tags` (pipe-separated slugs), `source_file`

**Cursor prompt:**

```text
In this workspace:

1. Parse `Bioregional Observatory/1 Data Standards/Bioregional Organizations – Editing Status.md`, heading `### With Case Studies`: build `CASE_STUDY_ORGS` (same rules as §3.5—first column `[[Name]]` or `[[path/Name]]`, strip to basename matching `4 Bioregional Organizations/<name>.md`).

2. For each `.md` under `Bioregional Observatory/4 Bioregional Organizations/` (exclude `Drafts/`) whose filename without `.md` is **in** `CASE_STUDY_ORGS` **and** whose body contains `## Activities`:
   - Parse each `###` subsection under `## Activities` until the next `###` or `##`.
   - `title` = ### heading text (activity name)
   - `description` = following paragraphs until next heading (markdown as plain text)
   - `ontology_tags` = extract #Tag tokens in that section as pipe-separated slugs **without** `#`
   - `organization_title` = filename without `.md`
   - `order` = 1,2,3… within that file’s Activities section
   - `source_file` = relative path

3. Skip org files not in `CASE_STUDY_ORGS`. Skip files with no `## Activities` section.

4. Output one CSV with columns: organization_title, order, title, description, ontology_tags, source_file. UTF-8, quote fields as needed.

5. Write the file to `Bioregional Observatory/Export/bioregional_organization_activities_export.csv`. If that file already exists in `Bioregional Observatory/Export/`, replace it entirely.
```

If parsing is painful, ship **without** `bioregional_organization_activities_export.csv` and add Activities manually in Notion (**§4 Steps 3–6** as needed).

---

### 3.7 `bioregional_sources_export.csv`

**Dedup:** Several vault files can share the same `**link`** (URL). The CSV should have **at most one row per unique link**. After parsing all sources, **keep the first row** seen for each normalized link and **drop** later duplicates (do not merge—skip). **Normalization:** trim whitespace; compare case-insensitively. If `link` is empty or missing, prefer **one row per file**; avoid duplicate empty-link rows unless two files truly need collapsing.

**§5 batches (after Notion is live):** When you add new sources from the vault for **§5**, build the CSV the **same way** as here: merge all new `.md` rows, then apply **this dedup rule** once. Before importing into Notion, **skip or remove URLs that already exist** in the **Sources** database so you do not duplicate rows (unless you intentionally use Notion’s merge/update flow).

**Columns (example):** `source_title`, `link`, `published_date`, `author_raw`, `description`, `related_organizations_raw`, `source_file`

**Cursor prompt:**

```text
1. Scan Bioregional Observatory/2 Bioregional Sources/*.md. For each file, parse YAML frontmatter only (no body below frontmatter).

2. Collect one candidate row per file with columns: source_title, link, published_date, author (YAML as string), description, related_organizations (YAML string as-is), source_file.

3. Deduplicate by link:
   - For each row with a non-empty `link`, compute key = trim(link).toLowerCase().
   - Emit rows in first-seen file order; for each key, output only the **first** row and **skip** any further rows with the same key.
   - Rows with empty/missing `link`: emit one row per file (no cross-file dedup unless you detect identical empty links—use source_file as unique id).

4. Emit the final table as UTF-8 CSV with quoted fields as needed.

5. Write the file to `Bioregional Observatory/Export/bioregional_sources_export.csv`. If that file already exists in `Bioregional Observatory/Export/`, replace it entirely.
```

**After the first Notion setup**, use **§5** for additional source types (theme/pattern bibliography), full-text storage, and imports that include **Ontology** relations—not only **§3.7** metadata scraping.

---

### 3.8 `organization-body-wikilinks.md` (inventory — not a CSV)

**Why:** One markdown file listing **which case-study orgs** have Obsidian-style `[[…]]` (and embeds) in the **body** below YAML, so you can resolve or replace them in Notion without spelunking the vault.

**Scope:**

- **Orgs:** only **### With Case Studies** in `Bioregional Organizations – Editing Status.md` (same `CASE_STUDY_ORGS` rules as **§3.5–§3.6**).
- **Body only:** below the closing `---` of YAML **except** `## Sources` and fenced code under it (e.g. Dataview). **Include** Background, Activities (`###` subsections), and Vision and Legacy—so embeds in Activities count too (e.g. **Alvelal** corridor wikilinks, **Colombia Regenerativa** iframe in Background).
- **Include:** wikilinks `[[Page Name]]`, `[[Page|alias]]`, paths; image embeds `![[…]]`; other narrative embeds (e.g. `<iframe …>`—note tag or `src`).
- **List each distinct raw token once** per org. If an org has nothing, omit it or write **none**.

**Output path:** `Bioregional Observatory/Export/organization-body-wikilinks.md` (same name as in **§3.1**).

**Example shape:**

```markdown
# Organization body — wikilinks & embeds (case-study bodies, excluding Sources)

## Alvelal
- Image embed: `![[Plan-AlVelAl-2024-5 (arrastrado).jpg]]`
- Wikilinks: `[[Corredor Verde para la Biodiversidad]]`, `[[Destino AlVelAl]]`, …

## Colombia Regenerativa
- Embed (iframe): `<iframe src="https://www.google.com/maps/d/embed?…">`
```

**Cursor prompt:**

```text
Write outputs only to `Bioregional Observatory/Export/`. Use the filename given in the last step; if that file already exists there, replace it entirely.

In this workspace:

1. Build `CASE_STUDY_ORGS` from `Bioregional Observatory/1 Data Standards/Bioregional Organizations – Editing Status.md` (`### With Case Studies` table), same rules as §3.5.

2. For each `CASE_STUDY_ORG` file under `4 Bioregional Organizations/` (exclude `Drafts/`):
   - Read the **body** after YAML. Include **Background**, **Activities**, and **Vision and Legacy**. **Exclude** the `## Sources` heading and everything after it, and exclude fenced code blocks (Dataview, etc.).
   - Extract **distinct** occurrences of:
     - `[[...]]` (Obsidian wikilinks; support `|` display aliases inside the brackets).
     - `![[...]]` (image/media embeds—full token including `!`).
     - Any **`<iframe`** opening tag (copy the full tag or `src` URL for identification).
   - Do **not** extract links from YAML frontmatter.

3. Write a single markdown file under `## <OrgName>` headings, bullet-list each distinct token (and a short label: wikilink / image embed / iframe). Skip orgs with nothing to list, or note “none”. Start the file with a top-level title line if useful (e.g. `# Organization body — wikilinks & embeds`).

4. Save to `Bioregional Observatory/Export/organization-body-wikilinks.md`. If that file already exists in `Bioregional Observatory/Export/`, replace it entirely.
```

This file is **not** imported into Notion. Use it in **§4 Step 4** alongside imported properties.

---

## 4. Notion: import, copy, and wiring

Work through these in order where it matters: after import, **get the org map and place fields right** before you invest in org page bodies and relations; save **Step 7** (database blurbs, About, Using, nav) until the databases feel populated enough to describe honestly.

---

### Step 1 — Import CSVs (order matters)

You’ll need Notion workspace access to create databases and run **Import CSV** / **Merge with CSV**. Have `Bioregional Observatory/Export/organization-body-wikilinks.md` ready but **do not** import it—it’s a working note. Prefer UTF-8 end-to-end (avoid editing CSVs in Excel if it breaks encoding; Sheets or direct import is safer).

1. **Ontology** ← `Bioregional Observatory/Export/patterns_ontology_export.csv`
  - Map `row_type` → **Type** (`Pattern` / `Tag`).  
  - Map `parent_pattern_name` → **Parent** (self-relation): empty for patterns; for tags, link to the **Pattern** row with matching `name` (fix in **Table** view after import if needed).  
  - Map `slug` to your stable id field if you use one. Map `short_summary` → summary/card fields. Map `long_description` to long text **or** paste into page body in **Step 6**.
2. **Organizations** ← `Bioregional Observatory/Export/bioregional_organizations_export.csv` — map **every column** to matching Notion properties (`title`, `id`, `type`, `category`, `website`, `description`, `place`, lat/lng or combined geo, `bioregional_context`, `activities`, `links`, `network_affiliation`, extras, `source_file`). Map `patterns` to relations / multi-select to **Tag** rows only (slugs must match Ontology **Tag** `slug`). **Status** is not in the CSV—set from **Editing Status** if you use a Status property. Map `background_section` and `vision_legacy_section` to long text **or** paste per **Step 3**.
3. **Sources** ← `Bioregional Observatory/Export/bioregional_sources_export.csv` — file is **deduped by unique `link`** (**§3.7**), with **§5** additions merged in before export. Raw wiki strings in YAML → resolve in **Steps 4–5**.
4. **Activities** ← `Bioregional Observatory/Export/bioregional_organization_activities_export.csv` if you have it — **case-study orgs only**; relations to **Tag** rows and **Organizations**; clean wiki-style fields in **Step 5**.

If import fails, fix CSV quoting and re-import.

---

### Step 2 — Organizations map view and place strings

**Goal:** **Organizations** in **Map** layout is set up correctly, pins reflect real locations, and **place** (and any address/geo fields you map) behave the way Notion expects—**before** you polish org page bodies and relations.

1. Open **Organizations** → add or switch to **Map** view. Wire the map to the right property (usually **Place** or your combined location field—whatever you mapped from YAML `place` / `location` during **Step 1**).
2. Scan the map: **missing pins**, **obviously wrong locations**, or rows that failed to geocode are your signal that a **place string** (or lat/lng pair) is off.
3. **If only a handful are wrong:** fix those rows **in Notion**—edit **Place** (or coordinates) until the pin is right. Quick sanity-check a few rural or ambiguous names so you trust the rest.
4. **If many are wrong or missing:** don’t brute-force in Notion. **Stop** and go back to the **local source of truth** (Obsidian org notes) and **fix** `place` **/** `location` **in bulk**—then **re-export or re-sync** and re-import / merge as your workflow allows.

Set this **Map** view as the workspace **default** / landing (what opens first) once you’re happy with coverage—same intent as in **§2.2**.

---

### Step 3 — Organization pages: Background, Vision, Activities Feed, Sources

Use **Editing Status** as the source of truth for which orgs have real case studies.

**For orgs with case studies (~50):**

1. **Background** — Paste `background_section` from import (or from vault: `## Background` through the line before `## Activities`, including subheadings). **Only** Background + its `###` subsections—not Activities or Sources.
2. **Activities** — On the **same** Organization page, add a **linked view** of **Activities**:
  `/linked` → **Create linked view** → **Filter:** **Organization** **is** *this org* → layout **Feed** → **Sort** by **Order** ascending.
3. **Vision and Legacy** — Paste `vision_legacy_section` (or from vault: `## Vision and Legacy` through the line before `## Sources`).
4. **Sources** — Linked view of **Sources**, **Filter:** **Organization** **is** *this org*, so vault `## Sources` / Dataview becomes live relations—not pasted markdown.
5. If the Feed is empty, check the **Activities** table for missing rows or broken Organization / Order.

**For metadata-only orgs (~60+):** skip Background / Vision body paste; add **Activities** / **Sources** views only if your schema still uses them.

---

### Step 4 — Organizations: wikilinks, embeds, and relations

This is where **relation** work on organizations really starts—set yourself up so links stay maintainable.

**Relations:** Whenever you create or rely on **Relation** properties, **turn on reciprocal / two-way links** wherever Notion offers it (Organizations, Activities, Sources, Ontology). That way each side of a relationship stays visible without duplicate upkeep. Keep doing that for **Steps 5–6** as well.

Resolve wiki-style linking for **Organizations** first; **Steps 5–6** extend to Activities, Sources, and Ontology.

**1) Body: `[[wiki]]`, `![[…]]`, iframes**  
Use `Bioregional Observatory/Export/organization-body-wikilinks.md`: for each listed token, point to the right **relation** or Notion equivalent (usually another **Organization**); replace **images** with uploads or links; replace **iframes** with embed blocks or links. If an org isn’t listed (or says **none**), skip. YAML `[[…]]` is step 2.

**2) Properties on Organization rows**  
Imported fields may still hold **raw `[[wiki]]` text** (`patterns`, `network-affiliation`, `related_*`, etc.). Connect orgs to **Activities**, **Ontology**, **Sources**, and **other Organizations** as your schema expects.

**Workflow:** add a **Relation** next to the legacy text → **resolve row by row** into **two-way** relations → **delete** or **hide** the old text property when you’re confident.

**3) Consistency**  
After this step, **Organization** rows shouldn’t depend on unparsed wiki strings for anything that should be a relation.

---

### Step 5 — Activities and Sources

**Activities**

- Link each row to the right **Ontology** tag(s). Turn any leftover **raw wiki / slug text** into clean **relations**—especially **Activities → Ontology**.
- Confirm **Organization** relation matches **Steps 3–4**.
- Spot-check for broken relations, empty required links, or import leftovers.

**Sources**

- Resolve **Sources ↔ Organizations** (and other YAML wiki lists) into **two-way relations**; drop redundant text columns once relations are authoritative.
- Quick pass: titles, URLs, org links look sane.

---

### Step 6 — Ontology (patterns and tags)

By now, Ontology relations are mostly wired from CSV and **Steps 4–5**; this step is **structure, narrative on the page, and cleanup**.

1. **Parent ↔ child:** Confirm **Pattern** → **Tag** **Parent** for every tag (self-relation on **Ontology**). Two-way where Notion allows.
2. **Page content:** For **each** row (Pattern and Tag), get `long_description` from CSV or the long-text property into the **page body** so the story lives in the document, not only in properties.
3. **Filtered Activities:** On **each** Pattern and Tag page, add a **linked view** (or **Feed**) of **Activities**:
  - **Pattern:** activities whose tags are **children** of this pattern (e.g. tag’s **Parent** = this pattern), or your equivalent.  
  - **Tag:** activities linked to **this** tag only.  
   Layout **Feed** unless you prefer a table; sort by **Order** or org as needed.
4. **Sources (after §5):** When **Sources ↔ Ontology** relations exist, add a **linked view** of **Sources** on each relevant **Pattern** / **Tag** page (same mechanics as **§5.7 step 5**)—so pattern pages show **activities and readings** together.
5. **Wiki / redundant columns:** Resolve leftover wiki fields on Ontology rows; verify rollups and linked views; **remove** duplicate import-only columns superseded by relations.
6. **Do not** paste duplicate “Activities (by organization)” blocks from old vault pattern `.md` files.

---

### Step 7 — Database blurbs, About, Using, and navigation

**Map landing** should already match **Step 2** (Organizations **Map** as default). Here you add **visitor-facing text** and sibling pages.

**Database descriptions** (the text Notion shows **under each database title** / in the database’s description or top-of-page note—exact UI varies by layout): 

1. **Organizations** — What the workspace is, the **map** paragraph (what the map shows, pins, opening org pages). Add a line that the **same database** has **Table** (and other) views for the full list.
2. **Ontology** — What patterns vs tags are, how to browse (gallery/table), and that **tags** mostly appear **under** their pattern—not a “Home-only patterns” gallery, but the same idea in prose.
3. **Sources** — What counts as a source (organization-linked **and**, after **§5**, theme/pattern readings), how rows link to **Organizations** and (when populated) **Ontology**, and that the bibliography may grow post-launch (**§5**).
4. **Activities** (if you use a visible full-database view) — One or two sentences: rows are **activity** entries; detail and Feeds show up on **organization** and **ontology** pages.

**About** — Create a page; paste **narrative** copy: what **bioregioning** is, what a **bioregional organization** is, **Observatory / BKC** in brief, how the material was produced, **credits**, **contact**, **links out**, **high-level** caveats (drafts, editorial status). **Do not** put step-by-step database instructions here—that belongs on **Using the Observatory**.

**Using the Observatory** — Create a page; paste the **reader guide**: what each database is for, how to use the **map** and linked views, how **Activities** Feeds relate to org and pattern pages, **relations** and filters, a sensible **reading order**, caveats (metadata-only orgs, draft status, etc.). Keep it **task-oriented**.

**In-page navigation** — Under the title on **About**, **Using the Observatory**, on the **Organizations** landing (map) context if Notion gives you a title block, and on hub pages: one compact row of **Link to page** / `@` links—e.g. **Organizations (map)** · **About** · **Using the Observatory** · **Ontology** · **Sources** · **Activities** (trim to what you actually expose). Repeat or trim on child pages as useful.

---

### Step 8 — Status and QA

Align Organization **Status** with the editing-status doc if you use it. Spot-check: **Organizations** **Map** from **Step 2** (default open, pins/places look right); **Ontology**, **Sources**, (and **Activities** if applicable) have short **description** text from **Step 7**; **About** and **Using the Observatory** read complete; **in-page nav** links work; **two-way** relations on a sample of rows; one case-study org (Background + Vision + Activities Feed + Sources view); one **Pattern** and one **Tag** (long description on page + Activities Feed); **Activities** and **Sources** links. Confirm **Drafts** handling matches your project decision.

---

### Step 9 — Short checklist (end-to-end)

1. **Step 2** — Organizations **Map** view, **place** / geo check; few fixes in Notion vs bulk fix in vault + re-import if many broken; set map as default landing.
2. **Step 3** — Org pages: Background + Vision; per-org Activities Feed + Sources linked view.
3. **Step 4** — Organizations: relations setup + body inventory + YAML → relations; two-way links.
4. **Step 5** — Activities & Sources: ontology on activities, sources ↔ orgs, sanity pass.
5. **Step 6** — Ontology: parent/child, long descriptions on pages, Activity feeds per row, drop redundant columns.
6. **Step 7** — Database blurbs, About, Using, nav.
7. **Step 8** — QA.

---

## 5. Sources update (after first Notion setup)

This phase is **deliberately sequenced after §4**: stand up the **Organizations**, **Sources**, **Ontology**, and **Activities** databases, validate the map and relations, and only then deepen the **Sources** layer. That order matters because the work below is **substantial**, depends on **collaborator input** that is not all in hand yet, and benefits from a **live database** you can attach new rows and relations to without blocking the first migration.

### 5.1 Rationale and timing

- **Time and complexity** — Ingesting full texts, converting files, generating and vetting metadata, and wiring **Sources ↔ Ontology** across many rows will take focused effort; it should not hold up the initial Observatory launch.
- **Waiting on lists** — Curated bibliographies from collaborators (**Tijn** and **Maria**) are still expected; starting a rigid pipeline before those land would mean rework.
- **Notion first (initial Observatory), vault first (this phase)** — The **first** launch uses **§3–§4**. For **new / expanded** sources, treat the **Obsidian vault** as the place where bibliography entries and **which ontology tags they touch** are authored and reviewed **before** you push another CSV to Notion. Notion import does not reliably create **Relation** objects from YAML alone—you **re-wire relations after import** (**§5.7**).

---

### 5.2 Expanded scope: what “Sources” will mean

**Today (vault + first import):** Most rows trace to **case studies**—materials whose primary job is to support a specific **Organization** profile (`related_organizations` in YAML).

**Target (this update):** The Sources database should also hold **theme- and pattern-aligned** material—reports, essays, toolkits, talks, and clippings on cross-cutting topics such as **systemic finance for bioregions**, **bioregional governance**, **landscape portfolios**, **MRV**, **rights of nature**, and similar **ontology-sized** themes—even when no single org note is the anchor.

Those two kinds of item can overlap (one PDF might cite both an org and a pattern cluster); the **standards doc** will use metadata to distinguish **primary intent** and to drive filters in Notion.

---

### 5.3 Discovery: building the candidate list

Aim for a **working backlog** of URLs and files before batch processing.

- **Seed collection**  — One starting set to mine is [this example / collaborator collection](https://www.notion.so/2ffb5c91195380cc9b64ee454d99e099?v=2ffb5c9119538005b3ee000ca24e148c) 
- **Manual adds** — ...
- **Manual adds** — …
- **Manual adds** — …
- **Collaborators** — **Waiting for curated lists from Tijn and Maria**; merge those in when they arrive so deduplication and YAML generation run once over a fuller set.

---

### 5.4 Full text in the system of record

**Goal:** The database (and ideally vault parity) should be able to hold **full content**, not only citation metadata—so search, AI-assisted tagging, and future exports are grounded in the actual text.

- **Web** — Save or clip full pages where licensing and tools allow (Markdown/HTML capture).
- **PDF and similar** — Store the binary in your agreed archive; **convert to Markdown** (OCR or text extraction as needed) for a readable `.md` body under `2 Bioregional Sources/` or an adjacent folder, consistent with your backup policy.
- **Body field** — Long-form content lives in the note **body** below YAML; the CSV / Notion import for the **first** pass may still be metadata-only, but this phase should plan for **long text** or **attachments** on **Sources** rows in Notion where you want the full text visible.

---

### 5.5 Metadata, YAML, and standards (`Bioregional Sources – Standards.md`)

**Standards change (do this early in the phase):** Extend the schema so **theme / pattern-oriented** sources are not confused with **case-study-only** sources—for example a dedicated field such as `source_category` (`case_study` | `theme_reference`) or an equivalent **Type** / **Scope** property mirrored in Notion. Existing files can default to `case_study` when `related_organizations` is present.

**Descriptions:** For theme references, YAML `description` should be **more detailed** than the short blurbs used for org-linked stubs—enough for a reader to decide relevance without opening the file (see updated character / structure guidance in the standards doc).

**AI-assisted pass:** Run new or converted sources through an AI step that:

- Proposes complete frontmatter from the **full text** (title, link, date if inferable, authors, `source_category`, `related_organizations` and/or `related_ontology_slugs` as applicable).
- Drafts a **rich `description`** aligned with the new standards.

**Human pass:** Spot-check every row for accuracy, tone, and privacy/licensing **while still in the vault**—before you treat the note as ready to export.

---

### 5.6 Linking sources to the ontology **in Obsidian** (local, before Notion)

This step is **only in the vault**. There is **no Notion work** here yet.

**Goal:** Each source note carries explicit machine-readable links to the **tag** level of your ontology, using YAML such as `related_ontology_slugs` (tokens without `#`, matching **Patterns Schema** / org `patterns:`—see `Bioregional Sources – Standards.md`).

**Workflow:**

1. Optional **AI pass** — suggest slugs from the full text.
2. **Human pass** — confirm or edit slugs; add or keep `related_organizations` for case-study sources.

The vault is the **source of truth** for “this PDF speaks to **Governance_Design**, **Finance_Assesments**, …”. CSV export carries slugs and orgs as **text**; **Notion Relation** fields are filled in **§5.7 step 4**, because CSV import usually does not create working relations.

---

### 5.7 Ordered pipeline: vault → CSV → Notion import → fix relations → Sources blocks on Ontology pages

Do these **in order**. Step 5 only works after step 4.

1. **Finish each note in Obsidian** — Body (**§5.4**), YAML (**§5.5**), `related_ontology_slugs` + `related_organizations` (**§5.6**).
2. **Export a CSV** — Prefer **only URLs that are not already** in Notion **Sources** (or export from the vault and **drop rows** whose `link` already exists in Notion). When building from many files, still enforce **one row per normalized URL** inside that export (**§3.7**). Include plain-text columns for anything import cannot turn into relations (e.g. pipe-separated ontology slugs).
3. **Import into Notion** — Add rows to the **Sources** database. Treat as a metadata load—**Relation** fields usually still need step 4.
4. **Fix relations in Notion** — Open **Sources**. For each new row, set **Relation → Organization(s)** and **Relation → Ontology** to the correct rows, using vault YAML / the CSV as a checklist. Enable **two-way** relations where useful. Spot-check from an Ontology page that backlinks look right.
5. **Add a Sources block on each Pattern / Tag page** — **After** step 4. Open an **Ontology** row as a **full page** (the Pattern or Tag you want to enrich). On that page:
  - Insert a **linked view** of the **Sources** database (`/linked` → **Sources**, or equivalent).
  - **Filter** the view so it lists only sources whose relation to Ontology **includes this page** (wording in Notion is often: the Sources→Ontology relation **contains** *Current page*—exact labels depend on your property names).
  - Title the block (e.g. **Related sources**). Repeat per Pattern/Tag, or create one layout and **duplicate** / use a **template**.
  - Same page already has **Activities** from **§4 Step 6**; this adds **readings** next to **practice**.
6. **Visitor copy** — Adjust **Sources** / **Ontology** blurbs if needed (**§4 Step 7**).

---

## 6. Quick reference (paths)

- Standards: `1 Data Standards/Bioregional Organizations – Editing Status.md`, `Bioregional Sources – Standards.md`  
- Pattern taxonomy: `5 Patterns/Patterns Schema.md`  
- **Cursor / export outputs (replace if same name exists):** `Bioregional Observatory/Export/patterns_ontology_export.csv`, `bioregional_organizations_export.csv`, `bioregional_sources_export.csv`, `bioregional_organization_activities_export.csv`, `organization-body-wikilinks.md`  
- Vault inputs: `2 Bioregional Sources/`, `4 Bioregional Organizations/`, `5 Patterns/`  
- Day-to-day paste / check work in Notion: `4 Bioregional Organizations/`, `5 Patterns/` — **not** `2 Bioregional Sources/` for org body text (Sources rows come from `Export/bioregional_sources_export.csv` + **§4**).

