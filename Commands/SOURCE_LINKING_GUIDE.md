# Source Linking Guide

This guide explains how to add source links to organization notes, linking facts and claims back to their original source documents.

## Purpose

Source linking provides transparency and traceability, allowing readers to verify information and find additional context. Each fact, statistic, quote, or claim should be linked to its source document.

## Source Files Location

Source files are located in:
```
6 🍂 Compost/Bioregional Sources/
```

Each source file has frontmatter with a `Link:` field that contains the URL to use for linking.

## Core Rules

### 1. Link Length: 1-5 Words Only
- ✅ **Good:** `[£500 million](url)`
- ✅ **Good:** `[25 diverse partner organisations](url)`
- ❌ **Bad:** `[The Alliance estimates that £500 million in long-term investment is needed to truly restore and expand Scotland's rainforest](url)`

Links should highlight the key fact or concept, not entire sentences.

### 2. One Link Per Paragraph Per Source
- If a paragraph contains facts from **only one source**, link **once per paragraph** (typically the first or most important fact).
- If a paragraph contains facts from **multiple sources**, you can link each source **once** (when that source first appears).
- Only link again in the same paragraph if there's **another linked source in between**.

**Example - Single Source (link once):**
```
The Alliance has adopted 11 community-focused projects that cover more than 15% of Scotland's rainforest zone. These projects include Beò Airceig, Appin Rainforest Regeneration, and Loch Lomond Rainforest Project.
```
Should become:
```
The Alliance has adopted [11 community-focused projects](url) that cover more than 15% of Scotland's rainforest zone. These projects include Beò Airceig, Appin Rainforest Regeneration, and Loch Lomond Rainforest Project.
```

**Example - Multiple Sources (link each once):**
```
Acción Serrana has developed a sophisticated restoration infrastructure which includes maintenance of protective fencing and seed collection. They run more than 26 nurseries producing Polylepis trees across 12 operational areas.
```
Should become:
```
Acción Serrana has developed a sophisticated restoration infrastructure which includes [maintenance of protective fencing and seed collection](source1-url). They run more than [26 nurseries](source2-url) producing Polylepis trees across 12 operational areas.
```

### 3. What to Link
Link these types of content:
- **Statistics and numbers:** `[30,000 hectares](url)`, `[£500 million](url)`, `[70% survival rates](url)`
- **Dates and milestones:** `[2021](url)`, `[By 2045](url)`
- **Key facts:** `[25 diverse partner organisations](url)`, `[1 million hectares](url)`
- **Project names:** `[Beò Airceig](url)`, `[Common Ground Forum](url)`
- **Quotes and attributed statements:** `[one land manager](url) put it: "..."`
- **Specific programs or initiatives:** `[Our Rainforest Futures](url)`, `[Academia Biosférica](url)`
- **Organizations and partnerships:** `[Acción Andina](url)`, `[NatureScot](url)`

### 4. What NOT to Link
- General descriptive text that isn't a specific fact
- Concepts that are common knowledge
- Text that doesn't come from a specific source

## Step-by-Step Process

### Step 1: Identify Source Files
Find related source files in `6 🍂 Compost/Bioregional Sources/` that match the organization name. Check:
- Filename contains the organization name
- Frontmatter `Related Organizations:` field links to the organization
- Content matches what's in the organization note

### Step 2: Extract Source URLs
Read the frontmatter of each source file to get the `Link:` URL:
```yaml
---
Author: "[[Alliance for Scotland's Rainforest]]"
Link: https://www.act-now.org.uk/Handlers/Download.ashx?IDMF=...
Published Date: 2025-08-01
---
```

### Step 3: Map Facts to Sources
Go through the organization note and identify which facts come from which source:
- Read the source files to understand their content
- Match statistics, quotes, and claims to their sources
- Note which source contains which information

### Step 4: Add Links
For each paragraph:
1. Identify all facts that need linking
2. Determine which sources they come from
3. Apply the "one link per paragraph per source" rule
4. Create links with 1-5 words highlighting the key fact

### Step 5: Verify
- Check that all facts are linked
- Ensure links are 1-5 words
- Verify no paragraph has duplicate links from the same source
- Confirm links point to correct source URLs

## Examples

### Example 1: Single Source Paragraph
**Before:**
```
The Alliance for Scotland's Rainforest (ASR) was formed in 2021 to address this challenge. The Alliance now has 25 diverse partner organisations and works collaboratively with 20 more, all of whom are committed to pooling their resources for the benefit of Scotland's rainforest.
```

**After:**
```
The Alliance for Scotland's Rainforest (ASR) was formed in 2021 to address this challenge. The Alliance now has [25 diverse partner organisations](url) and works collaboratively with 20 more, all of whom are committed to pooling their resources for the benefit of Scotland's rainforest.
```
*(Only one link needed since all facts come from the same source)*

### Example 2: Multiple Source Paragraph
**Before:**
```
Acción Serrana has developed a sophisticated restoration infrastructure which includes maintenance of protective fencing, seed collection, and nursery construction. They run more than 26 nurseries producing Polylepis trees across 12 operational areas.
```

**After:**
```
Acción Serrana has developed a sophisticated restoration infrastructure which includes [maintenance of protective fencing, seed collection, and nursery construction](source1-url). They run more than [26 nurseries](source2-url) producing Polylepis trees across 12 operational areas.
```
*(Two links because information comes from two different sources)*

### Example 3: Statistics and Numbers
**Before:**
```
The Alliance estimates that £500 million in long-term investment is needed. To date, the Scottish Government has contributed £3.8 million towards ASR's projects, with an additional £6.3 million provided to Forestry and Land Scotland.
```

**After:**
```
The Alliance estimates that [£500 million](source1-url) in long-term investment is needed. To date, the Scottish Government has contributed [£3.8 million](source2-url) towards ASR's projects, with an additional £6.3 million provided to Forestry and Land Scotland.
```
*(Link key numbers, not entire phrases)*

## Common Patterns

### Pattern 1: Multiple Facts from Same Source
Link the first or most prominent fact, then continue with other facts unlinked:
```
The work spans over [70 consecutive campaigns](url), resulting in more than 876,000 native trees planted across more than 290 hectares of degraded mountain landscapes. Each restoration campaign involves an extensive collaboration network: over 25 organizations including NGOs, government institutes, and businesses working together.
```

### Pattern 2: Quote Attribution
Link the attribution, not the quote itself:
```
As [one land manager](url) put it: "I've been filled with hope by the number of different people coming together with the aim of saving the rainforest."
```

### Pattern 3: Project/Program Names
Link the name when first mentioned:
```
[Our Rainforest Futures](url), supported by the [National Lottery Heritage Fund](url), creates jobs and skills training opportunities across the west of Scotland.
```

## Troubleshooting

### Issue: Too many links in one paragraph
**Solution:** Apply the "one link per paragraph per source" rule. If all facts come from one source, only link once (typically the first or most important fact).

### Issue: Links are too long
**Solution:** Extract only the key fact (1-5 words). Instead of linking entire sentences, link just the number, name, or key concept.

### Issue: Not sure which source to use
**Solution:** Read through the source files to find where the fact appears. If a fact appears in multiple sources, use the most authoritative or primary source.

### Issue: Source file doesn't have a Link field
**Solution:** Check if the source file has a different URL field, or check if there's a related link in the content. If no URL is available, note this in a comment or skip linking that fact.

## Best Practices

1. **Be selective:** Link the most important or verifiable facts, not every mention
2. **Keep it readable:** Links should enhance, not clutter, the text
3. **Be consistent:** Use the same linking style throughout the document
4. **Verify sources:** Double-check that facts match what's in the source files
5. **Test links:** Ensure URLs are valid and accessible

## Quick Reference Checklist

When adding source links, verify:
- [ ] Links are 1-5 words only
- [ ] Only one link per paragraph per source
- [ ] All key facts, statistics, and quotes are linked
- [ ] Links point to correct source URLs from frontmatter
- [ ] Text remains readable and not cluttered with links
- [ ] Multiple sources in same paragraph are each linked once (when that source first appears)

