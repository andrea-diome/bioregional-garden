---
id: bioregioning-tayside
type: organization
category: Bioregional Organizer
website: https://bioregioningtayside.scot/
description: |
  Bioregioning Tayside takes a non-anthropocentric, place-based approach to regional regeneration, centering ecological systems alongside human communities. Guided by the principle "change the frame, change the story," the initiative aims to cultivate new narratives of place that support resilience in the face of climate disruption, biodiversity loss, and economic instability.
place: Tayside, Scotland
location:
  - 56.5
  - -3.4
bioregional_context: |
  A substantial region in Central Scotland centered around the River Tay catchment system, extending from mountains through to the Tay estuary. The area encompasses diverse landscapes, including one of Europe's most important Atlantic salmon spawning grounds. Their bioregion represents a significant portion of central Scotland's landmass, with varied ecosystems from highland to coastal areas.
activities:
  - Tayside Community Science Initiative
  - River Ericht Catchment Restoration
  - River Detectives
  - Strategy Games
  - Stocktake and Gap Analysis
patterns:
  - Citizen_or_Community_Science
  - Watershed_Repair
  - Vegetation_Planting
  - Habitat_Connectivity
  - Participatory_Workshops
  - Systems_and_Resource_Mapping
  - Participatory_Planning_and_Strategies
  - Finance_Assesments
  - Social_or_Network_Mapping
network-affiliation:
  - "[[BioFi Project]]"
links:
  - https://storymaps.arcgis.com/collections/c12190aeb01b47679345aa4c1d45a2e0
  - https://erichtcatchment.scot/wp-content/uploads/2025/03/Stocktake-and-Gap-Analysis_summary-compressed.pdf
status: ✅ Case Study Completed
---
## Background

Tayside is a large swath of central Scotland organized around the River Tay catchment—from mountain headwaters to the estuary—where Atlantic salmon and varied ecosystems tie upland, strath, and coast into one hydrological story. The initiative treats that whole gradient as the practical frame for regeneration work.

### Origins and Network

Bioregioning Tayside grew out of the Cateran Ecomuseum’s “museum in the landscape,” which prepared the lead organizers to think at bioregional scale. They stay connected across Tayside and with peer initiatives such as [[Bioregional Learning Centre South Devon]], which helped them get started. [The core team is small](https://erichtcatchment.scot/wp-content/uploads/2025/03/Stocktake-and-Gap-Analysis_summary-compressed.pdf), held together by long collaboration, friendship, and shared care for the living world.

A theory of change and catchment-wide strategic goals are still in draft. Learning is mostly organic—convened when an issue forces collective attention—and technical support is bought in when grants allow (for example, a leading Scottish food journalist serves as Food Ambassador).

## Activities

### Tayside Community Science Initiative

#Citizen_or_Community_Science
As one of five NatureScot pilots, the initiative asks how community-led monitoring can strengthen resilience and regeneration—grounded in place-based knowledge, shared learning, and collective agency.

An opening mapping phase [surfaced recurring problems](https://youtu.be/m47HX3U2Auo): incompatible methods across groups, weak hooks to regional or national strategies, and cases where communities collect extensive data but rarely see direct benefit. The team is now documenting live examples—from flood monitoring to heritage work on how Strathmore land-use history altered water paths—and asking what **adaptive governance** would mean for community monitoring that actually feeds decisions.

### River Ericht Catchment Restoration

#Watershed_Repair #Vegetation_Planting #Habitat_Connectivity
The Ericht is among Europe’s most important Atlantic salmon spawning systems. Restoration finance nationally falls short of need; new policy instruments are appearing, and this project is testing [how to operate in that shifting policy and funding terrain](https://youtu.be/m47HX3U2Auo).

Work includes woodland and peatland restoration, with salmon survival as the narrative anchor: as one participant put it, many doubt salmon can persist—“but we’re going to do our best to see what we can do.” Habitat repair is treated as the decisive lever for keeping salmon in these rivers.

### River Detectives

#Citizen_or_Community_Science #Watershed_Repair
River Detectives extends the community-science approach toward catchment care. From August 2023 to August 2024, residents researched historic management of rivers, bogs, and lochans—asking what past practices might teach present stewardship.

The **Flax & Flood** strand traced mills, weather, and water—how nineteenth-century climate shifts and extreme events shaped operations and supply. That historical ecological knowledge informs today’s questions. Part 2 turns toward systematic monitoring so communities can describe current river conditions and inform management choices.

### Strategy Games

#Participatory_Workshops
From 2023-2025, a strategy game was implemented in the Ericht catchment bioregion. The process began with listening to diverse stakeholders—farmers, anglers, land managers, estate owners, and community leaders—to understand their roles and perceptions. This information formed the basis for a prototype game representing the landscape's resources and dynamics. The games help players visualize interconnections across the landscape, demonstrating how individual actions impact others' livelihoods and environmental conditions.

### Stocktake and Gap Analysis

#Finance_Assesments #Social_or_Network_Mapping

Between autumn 2024 and early 2025, two directors held **ten** conversations with [[**Dark Matter Labs]]**, working through **fifteen** dimensions of how the Tay might one day host **bioregional financing facilities** without being pulled into finance-as-usual.The [stocktake and gap analysis summary](https://erichtcatchment.scot/wp-content/uploads/2025/03/Stocktake-and-Gap-Analysis_summary-compressed.pdf) names what followed: most effort still moves on **grants**; directors absorb much of the labour **unpaid**; the **orchestrated live portfolio** stays **narrow** while a longer shelf of ideas waits on restricted funds and courage. Relationships with power and place are understood in the room more often than in a single shared atlas; bioregion-wide **visioning** is deliberately cautious because neighbours want motion, not another talking shop. Pilots such as the Ericht point toward **MRV** and a possible **nature-finance aggregation** path, yet no Tay-dedicated financial vehicle exists—only the question of what must harden first so a facility could be trustworthy rather than ornamental.

## Vision and Legacy

Priorities on the horizon include deeper mapping (including carbon sequestration options), a possible **nature-finance aggregation** platform so varied restoration projects can connect to capital, regenerative tourism, and more intentional choices about digital tools—alongside persistent questions of skills and governance. [Funding remains the binding constraint](https://erichtcatchment.scot/wp-content/uploads/2025/03/Stocktake-and-Gap-Analysis_summary-compressed.pdf): work is overwhelmingly grant-funded, nature-finance experiments are fragile under policy and corporate uncertainty, and no dedicated bioregional financial institutions exist yet. Engagement has been project-led and trust-based; a full bioregion-wide visioning process is still pending. Land and power in Scotland, thin investment in relationships, capacity gaps for restoration at pace, burnout, and the sheer complexity of restoration all slow change—yet visible projects and community voice are shifting what Tayside believes is possible, with arts and culture seen as under-used levers when resources allow.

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

