This document provides comprehensive guidance for creating and editing Bioregional Organization documentation. Use this as a reference when writing or updating organization profiles.

## Example Documents
For reference examples of well-structured and rewritten content, see:
- [[Acción Serrana]]
- [[Alliance for Scotland's Rainforest]]

These examples demonstrate the style, structure, and approach described in this guide.

## Frontmatter
All Bioregional Organization documents must include frontmatter (YAML between `---` markers at the beginning of the file). 

```
---
id: 
type:
category:
website:
description: >
	
place:
location:
- 
bioregional_context: >
	
activities:
  - 
patterns:
  - 
network-affiliation:
links:
  - 
status:
---
```

### Key Frontmatter Fields

- **`id`**: Permanent identifier (lowercase, hyphens for spaces, e.g., `accion-serrana`)
- **`type`**: Always `organization`
- **`category`**: One of: `Bioregional Organizer`, `Learning Network`, `Support Provider`, or `Funder`
- **`website`**: Organization's website URL
- **`description`**: Concise description (140-200 characters)
- **`place`**: Territory name (and optionally– region, country)
- **`location`**: Array with latitude and longitude coordinates
- **`bioregional_context`**: Concise description of the place, its unique context and challenges (140-180 characters)
- **`activities`**: Array of activity types that **must match the subsection headings** in the Activities section of the document (e.g., if you have "### Participatory Forest Restoration", include "Participatory Forest Restoration" in the activities array)
- **`patterns`**: Array of pattern tags that **must match the pattern tags** used in the Activities section of the document (e.g., `#Ecosystem_Management_and_Regeneration` becomes `Ecosystem_Management_and_Regeneration` in the array, without the `#` symbol)
- **`network-affiliation`**: Array of network affiliations. Include if source file author field includes: `[[BioFi Project]]`, `[[r3-0]]`, `[[Bioregional Weaving Labs]]`, or `[[Commonland]]`. Use wikilink format: `- "[[Network Name]]"`
- **`links`**: Array of relevant URLs
- **`status`**: One of: `👨🏼‍🦲 Human Edited`, `🤖 AI Edited`, `🤖 AI Written`, `🟨 Case Study Incomplete`, `🏷️ Frontmatter Only`, or `✅ Case Study Completed`

### Frontmatter Guidelines
- Ensure all required fields are present and properly formatted
- Field names should be lowercase (note: some existing files may have capitalized field names, but the standard is lowercase)
- Use YAML multiline strings (`>` or `|`) for longer text fields like `description` and `bioregional_context`
- Coordinates should be numeric values (latitude, longitude)
- Arrays should use YAML list syntax with `-` for each item

## Style and Tone of Voice

### Overall Approach
- **Engaging and narrative**: Write in a compelling, story-driven style that brings the organization and its work to life through narrative structure, flow, and human interest—but remain strictly factual. This is not fictional storytelling; it's factual reporting presented with narrative techniques (context, progression, human elements) to engage readers.
- **Factual yet accessible**: Use clear, jargon-free language while maintaining scientific accuracy
- **Place-centered**: Emphasize the ecological and cultural significance of the bioregion
- **Action-oriented**: Focus on what the organization does and achieves, not just what it is
- **Inclusive and respectful**: Honor indigenous and local communities, their knowledge, and their contributions
- **Source-based rewriting**: All content must be based on sources, but must be rewritten in your own words—never copy directly from source files. Synthesize information from sources into coherent, original prose.

### Writing Guidelines
- **Rewrite, don't copy**: Synthesize information from sources into original prose. Even when using specific facts or numbers from sources, express them in your own words and integrate them naturally into the narrative flow.
- Use specific numbers, metrics, and concrete examples to ground abstract concepts
- Include quotes from organization leaders, community members, or participants when available (quotes can be copied verbatim, but should be integrated into rewritten prose)
- Describe ecological processes and relationships clearly for non-specialist readers
- Balance technical detail with narrative flow
- Use active voice and present tense for current activities
- Avoid promotional language; focus on factual description
- **Maintain balance**: Strive for an engaging narrative style while ensuring every claim is traceable to sources and presented factually

### Example Tone
> "In the heart of Argentina, the Sierras Grandes of Córdoba represent the southernmost extension of the Andean mountain system. This high-altitude landscape shelters the Polylepis australis forest—known locally as 'tabaquillo'—the highest-growing native trees in the region, forming the highest forest on Earth."

## Source-Based Content Requirement

**CRITICAL**: All content in Bioregional Organization documents must be based on and derived from source files. Do not include information that cannot be traced back to a source file in `2 Bioregional Sources/`.

**Rewriting Required**: While all content must be based on sources, it must be rewritten in your own words. Do not copy text directly from source files. Synthesize information from sources into original, coherent prose that maintains factual accuracy while creating an engaging narrative flow.

### Identifying Relevant Sources
1. **Source File Location**: All sources are located in `2 Bioregional Sources/`
2. **Organization Matching**: Only use source files that include the organization's name in their `related_organizations` frontmatter field
   - The organization name to match is the file name of the organization document (excluding `.md` extension)
   - For example, if the organization file is `Acción Serrana.md`, match against `related_organizations` entries containing `Acción Serrana` or `[[Acción Serrana]]`
   - Matching is case-insensitive and normalized (handles accents, spaces, etc.)
3. **Using Source Links**: When referencing information from a source file, use the `link` URL from that source file's frontmatter as the reference link in your content
   - The `link` field contains the actual URL to the source material
   - This is the URL that should appear in markdown link syntax: `[link text](URL)`

### Source File Structure

Source files in `2 Bioregional Sources/` contain frontmatter with:
- `type: bioregional_source`
- `related_organizations`: Array of organization names (must match organization file name, excluding `.md`)
- `link`: URL to the source (use this URL when creating references in content)
- `source_title`: Title of the source
- `published_date`: Date of publication
- `author`: Author(s) of the source
- `description`: Brief description

### Linking Rules

1. **All content must be source-based**: Every factual claim, number, metric, or quote should be traceable to a source file
2. **Maximum one link per paragraph**: Avoid multiple links in the same paragraph
3. **Prioritize facts**: Link to specific numbers, metrics, dates, and concrete facts rather than general statements
4. **At least one per Activities subsection**: Every Activities subsection must include at least one source link
5. **Link format**: Use markdown link syntax: `[link text](URL)` where URL comes from the source file's `link` field
6. **Link placement**: Place links inline, naturally within sentences
7. **Link text**: Use descriptive text that indicates what the link provides (e.g., "[26 nurseries](URL)" not just "[source](URL)")

### Examples

**Good**:
- "They run more than [26 nurseries](URL) producing Polylepis trees" (URL from source file's `link` field)
- "The organization has planted [876,000 native trees](URL) across more than 290 hectares"
- "Approximately [70% of funding](URL) comes through Acción Andina's international network"

**Avoid**:
- Multiple links in one paragraph: "The organization [does restoration](URL) and [works with communities](URL) to [create jobs](URL)"
- Linking to opinions: "[The organization believes](URL) that restoration is important"
- Generic link text: "See [here](URL) for more information"
- Including information not found in source files

## Content Structure

### Required Sections

#### 1. Background
**Purpose**: Establish the ecological and cultural context of the bioregion and the organization's place within it.

**Content**:
- Describe the bioregion's unique ecological characteristics
- Explain why this place matters (biodiversity, ecosystem services, cultural significance)
- Outline key threats or challenges facing the region
- Provide geographic and ecological context

**Subsection: Origins and Network**
- When and how the organization was founded
- Connections to larger networks or alliances
- Key partnerships and relationships
- Evolution of the organization's scope or approach

**Subsection: Philosophy (optional, only include where they have made a concious effort to explain their philosophy in the materials)
- The core ideas or concepts that guide their work

**Tagging**: No tags required for Background section

**Referencing**: 
- All content must be based on source files in `2 Bioregional Sources/` that include this organization in their `related_organizations` field
- Include links to sources that provide ecological context, historical background, or threat assessments
- Use the `link` URL from source file frontmatter when creating references
- Prioritize linking references to facts with specific data about the bioregion (size, biodiversity, threats)

#### 2. Activities
**Purpose**: Detail the organization's core work, programs, and initiatives.

**Structure**: 
- Use multiple subsections, each focusing on a distinct activity area
- Each subsection should have a clear, descriptive heading

**Content Guidelines**:
- Describe what the organization does, not just what it plans to do
- Include specific metrics: hectares restored, trees planted, people engaged, funding secured, etc.
- Explain methodologies and approaches when relevant
- Describe collaboration networks and partnerships
- Include outcomes and impacts where available
- Mention challenges and how they're addressed

**Tagging**: 
- **REQUIRED**: Each Activities subsection MUST include at least one pattern tag from [[260326 Patterns Schema (Old)]]
- Use multiple tags if the activity spans multiple pattern categories
- Tags should accurately reflect the primary patterns demonstrated by the activity
- Format: `#Process_Name` (use underscores, not spaces)

**Referencing**:
- **REQUIRED**: All content must be based on source files in `2 Bioregional Sources/` that include this organization in their `related_organizations` field
- **REQUIRED**: At least one source link per Activities subsection
- Maximum one link per paragraph
- Use the `link` URL from source file frontmatter when creating references
- Prioritize linking to:
  - Specific numbers and metrics (hectares, trees, people, funding amounts)
  - Concrete facts and achievements
  - Methodological details
  - Quotes or direct statements
- Avoid linking to generic statements or opinions

**Example**:
```markdown
### Participatory Forest Restoration
#Ecosystem_Management_and_Regeneration
Acción Serrana has developed a sophisticated restoration infrastructure which includes maintenance of protective fencing, seed collection, [nursery construction and operation](https://youtu.be/zS367PdPNqw), seedling germination and transplantation, and strategic underplanting during the rainy season. They run more than [26 nurseries](https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject) producing Polylepis trees across 12 operational areas, creating a supply chain for high-altitude reforestation.
```

#### 3. Vision and Legacy
**Purpose**: Articulate the organization's long-term goals, aspirations, and desired impact.

**Content**:
- Future milestones and targets
- Long-term vision for the bioregion
- Legacy and replicability
- How the work contributes to broader movements or goals
- Quotes or statements about the future when available

**Tagging**: No tags required for Vision and Legacy section

**Referencing**: 
- All content must be based on source files in `2 Bioregional Sources/` that include this organization in their `related_organizations` field
- Include links to sources that describe future plans, targets, or vision statements
- Use the `link` URL from source file frontmatter when creating references
- Link to specific numbers or timelines mentioned

#### 4. Sources
**Purpose**: Automatically display all sources related to the organization.

**Implementation**: 
- **REQUIRED**: Use the exact code block below in every organization document
- This code queries the `2 Bioregional Sources/` folder for sources with matching `related_organizations` frontmatter
- The organization name must match exactly (case-insensitive, normalized) with the name in source files' `related_organizations` field
- Sources are displayed in a table sorted by `published_date` (descending)

**Code** (copy exactly):
```dataviewjs
const folderQuery = '"Bioregional Garden/2 Bioregional Sources"';
const orgName = dv.current().file.name;

function norm(s) {
  return String(s ?? "")
    .replace(/\u00A0/g, " ")
    .normalize("NFC")
    .trim()
    .toLowerCase();
}

function linkLikeToName(v) {
  if (v == null) return "";

  // Dataview "Link" objects commonly have .path and sometimes .display
  if (typeof v === "object") {
    if (v.path) {
      const base = String(v.path).split("/").pop();
      return base.replace(/\.md$/i, "");
    }
    if (v.display) return String(v.display);
  }

  // If it's a wikilink string, pull target out of [[...]] and drop alias
  let s = String(v).trim();
  const m = s.match(/^\s*\[\[(.*)\]\]\s*$/);
  if (m) s = m[1];
  s = s.split("|")[0].trim();
  return s.replace(/\.md$/i, "");
}

const sources = dv.pages(folderQuery)
  .where(p => {
    const rel = dv.array(p.related_organizations).map(linkLikeToName).map(norm);
    return rel.includes(norm(orgName));
  })
  .sort(p => p.published_date, "desc");

dv.table(
  ["Source", "Description", "Author"],
  sources.map(p => [
    `[${p.source_title}](${p.link})`,
    p.description,
    p.author
  ])
);

```

## Tagging Guidelines

### Process Selection
1. **Review Patterns Schema.md**: All tags must exist in [[260326 Patterns Schema (Old)]]
2. **Match activities to patterns**: Select tags that accurately describe what the organization does
3. **Use multiple tags**: An activity can demonstrate multiple processes
4. **Be specific**: Choose the most specific pattern that applies

### Tag Format
- Use exact pattern names from [[260326 Patterns Schema (Old)]]
- Format: `#Process_Name` (hash symbol, no spaces, underscores between words)
- Place tags at the beginning of Activities subsections, before the first paragraph
- Tags are case-sensitive; use exact capitalization from schema

### Tag Placement Example
```markdown
### Monitoring, Evaluation, and Learning
#Ecological_Monitoring
A robust monitoring system ensures transparency and scientific rigor...
```

### Common Tag Combinations
- `#Ecosystem_Management_and_Regeneration` + `#Ecological_Monitoring`
- `#Governance_Bodies` + `#Commons_Governance_Protocols`
- `#Community_Services` + `#Learning_Programs`
- `#Results_Based_Financing` + `#Philanthropic_Funding`
- `#Value_Chain_Development` + `#Ecosystem_Management_and_Regeneration`

## Quality Checklist

Before finalizing a Bioregional Organization document, ensure:

- [ ] Frontmatter follows the template in [[002 Bioregional Organizations – Standards]] with all required fields
- [ ] `category` is one of: `Bioregional Organizer`, `Learning Network`, `Support Provider`, or `Funder`
- [ ] `status` is one of: `✅ Human Edited`, `🤖 AI Edited`, `🤖 AI Written`, `🟨 Case Study Incomplete`, `🏷️ Frontmatter Only`, or `✅ Case Study Completed`
- [ ] `activities` array matches subsection headings in Activities section
- [ ] `patterns` array matches pattern tags used in Activities section (without `#` symbol)
- [ ] `network-affiliation` includes networks mentioned in source files (if applicable)
- [ ] All content is based on source files in `2 Bioregional Sources/` that include this organization in their `related_organizations` field
- [ ] All content has been rewritten in original prose (not copied directly from sources)
- [ ] Writing balances engaging narrative style with strict factual accuracy
- [ ] Background section provides clear ecological and cultural context
- [ ] Activities section has multiple subsections covering different work areas
- [ ] Each Activities subsection has at least one pattern tag
- [ ] Each Activities subsection has at least one source link
- [ ] All source links use URLs from source files' `link` frontmatter field
- [ ] No paragraph has more than one source link
- [ ] Source links prioritize specific facts, numbers, and metrics
- [ ] Vision and Legacy section articulates long-term goals
- [ ] Sources section includes the exact dataviewjs code block
- [ ] All tags exist in [[260326 Patterns Schema (Old)]]
- [ ] Writing style is engaging, factual, and accessible
- [ ] Organization name (file name excluding `.md`) matches entries in source files' `related_organizations` field

## Notes for AI Agents

**Important Context**: Many existing Bioregional Organization documents have done a good job at sourcing appropriate content from source file. However, they often need improvement in **structuring** (organizing content into clear, logical sections and subsections) and **rewriting** (synthesizing source material into original, engaging prose rather than copying or closely paraphrasing), and including appropriate references. When editing existing documents, focus your efforts on improving structure and rewriting while preserving the accurate sourcing that's already in place.

**Reference Examples**: For examples of effective structure and rewriting, refer to [[Acción Serrana]] and [[Alliance for Scotland's Rainforest]]. These documents demonstrate the style and approach described in this guide.

When creating or editing Bioregional Organization documents:

1. **Frontmatter** - Ensure frontmatter follows the template.
2. **All content must be source-based** - Only include information found in source files in `2 Bioregional Sources/` that have the organization name (file name excluding `.md`) in their `related_organizations` frontmatter field
3. **Rewrite, don't copy** - Synthesize information from sources into original prose. Never copy text directly from source files, even when using specific facts or numbers
4. **Balance narrative and factuality** - Create engaging, story-driven prose while ensuring every claim is factual and traceable to sources
5. **Use source file links** - When referencing information, use the `link` URL from the source file's frontmatter as the reference URL
6. **Always check [[260326 Patterns Schema (Old)]]** before adding tags to ensure they exist
7. **Search source files** in `2 Bioregional Sources/` to find relevant sources by checking `related_organizations` frontmatter
8. **Match organization names** - The organization name to match is the file name excluding `.md` extension (e.g., `Acción Serrana.md` → match `Acción Serrana`)
9. **Prioritize factual content** - focus on what the organization does, not what it says it will do
10. **Include specific metrics** - numbers make the work tangible and credible
11. **Maintain consistent structure** - follow the section order: Background → Activities → Vision and Legacy → Sources
12. **Use quotes strategically** - include quotes from leaders or participants to add human voice (quotes can be verbatim)
13. **Link naturally** - integrate source links into sentences, not as separate citations
