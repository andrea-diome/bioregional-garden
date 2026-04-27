---
id: northeast-bioregioning-collective
type: organization
category: Bioregional Organizer
website: https://www.alliancemrw.org
description: |
  Also known as (or closely overlapping with) Alliance for the Mystic River Watershed, this collective brings together Indigenous and settler organizations across New England to regenerate land, housing, and livelihoods through Indigenous governance, ecological restoration, and regenerative infrastructure.
place: Maine, United States
location:
  - 42.4
  - -71.1
bioregional_context: |
  Covering the forests, rivers, and coastlines of the Northeastern U.S., this bioregion includes Algonquin-speaking territories and legacy industrial zones. It is abundant yet fractured, requiring cultural repair and integrated climate resilience strategies.
activities:
  - Northeast Bioregional Strategy & Intertribal Governance Framework
  - Northeast BFF & Venture Studio
  - Alliance for the Mystic River Watershed
patterns:
  - Network_Weaving
  - Participatory_Planning_and_Strategies
  - Investment_Vehicles
  - Venture_Cultivation
  - Cultural_Hub_or_Learning_Center
  - Grants_Programs
  - Rights_of_Nature
network-affiliation:
  - "[[BioFi Project]]"
links:
  - https://youtu.be/y9TJNPmz2Lc
  - https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject
  - https://www.wellspringcommons.org/bioregioningcollective
  - https://biobasedcollective.org/
status: ✅ Case Study Completed
---
## Background

The Northeast biome—often called New England—runs from forested interior to North Atlantic coast. Algonquin-speaking nations shaped and were shaped by these lands and waters for millennia; species and cultural practices still echo that co-evolution across Native and settler-descended communities.

Shared language and storylines help explain recurring ecological patterns across the region.

Colonial and industrial history sits close to the surface: early mills, including **Sam Slater**’s Pawtucket, Rhode Island, installations, exported a model of extraction that scaled across the continent. Today the region is materially wealthy yet sharply unequal—**Connecticut**, in greater New York’s orbit, long ranked among the most income-concentrated jurisdictions in the United States. Repair and climate resilience require cultural as well as technical work.

### Origins and Network Formation

The **Northeast Bioregioning Collective** (overlapping the **Alliance for the Mystic River Watershed**) gelled when the [[BioFi Project]] invited bioregional financing concepts and **six** [Northeast groups](https://youtu.be/y9TJNPmz2Lc) answered—largely unaware of one another. BioFi’s community of practice helped cross wires.

Participants converge on intertribal relationship and **right relations** as a compass. The collective acts as a **network of networks**: the **Connecticut River Bioregioning Collaborative** (weaving and mapping), **Center for an Ecology-Based Economy (CEBE)** in Maine, **Wellspring Commons** as a place-learning hub, and the **Bio-Based Materials Collective** (regenerative building from soil to structure), among others.

## Activities

### Northeast Bioregional Strategy & Intertribal Governance Framework
#Participatory_Planning_and_Strategies #Network_Weaving #Rights_of_Nature

A draft **regional regenerative strategy**—Indigenous co-governance at the core—bundles restoration with food, fiber, and fuel systems, then links those to efficient buildings, clean energy, and active mobility (trails, multi-use paths). The spatial imagination is villages and cities re-embedded in larger land regeneration.

Co-design with tribal and non-tribal partners proceeds under **rights-of-nature** framing; resources are steered toward projects that earn reciprocity with Native nations facing distinct colonial legacies.

### Northeast BFF & Venture Studio
#Grants_Programs #Investment_Vehicles #Venture_Cultivation

The group is building **paired capital**: a **bioregional financing facility** (trust capital aligned with an intertribal table) and a **venture studio** for bioregionally rooted enterprises unlikely to emerge from conventional markets. Profits from studio ventures are intended to help fund the broader institutional shift.

### Alliance for the Mystic River Watershed
#Participatory_Planning_and_Strategies #Cultural_Hub_or_Learning_Center

The **Alliance** models joint municipal–tribal planning for climate, equity, and ecosystem health. Philanthropy and unrestricted gifts have [passed USD 1 million](https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject) toward a watershed regeneration action plan. The Alliance aims to cut risk to **USD 400 million+** in climate-exposed assets in a 30-odd-square-mile basin. With the **Eastern Pequot Tribal Nation**, it is advancing a **5,000-square-foot** resilience hub showcasing regenerative building plus farmer training and land access.

## Vision and Legacy

The collective meets often—hybrid convenings, shared drafting, **storying in place**—moving toward common principles and a shared strategic vision.

Ingredients are present—systems maps, finance prototypes, land work, learning centers, currency experiments, university partnerships—but **relationship** is treated as the decisive asset. The bet is that this layered, confederated effort can advance **right relations** across the Northeast and beyond.
## Sources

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
