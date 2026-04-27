---
id: bay-delta-trust
type: organization
category: Bioregional Organizer
website: https://baydelta.notion.site/The-Bay-Delta-Trust-c59dc12d6ce14f858e6bfdfbe4fb7d54
description: >
  The Bay-Delta Trust, fiscally sponsored by the Buckminster Fuller Institute, operates as a weaving and convening initiative focused on improving network coordination and increasing regenerative investments in the bioregion. Their approach builds on a rich history of bioregional work in the area, including Peter Berg's influential contributions through the Planet Drum Foundation in the 1970s, which helped establish early municipal environmental programs.
place: San Francisco Bay Area, California, USA
location:
  - 37.8
  - -122.4
bioregional_context: >
  The San Francisco Bay-Delta bioregion encompasses the largest tidal estuary on the west coast of the Americas, centered around the San Francisco Bay and Sacramento-San Joaquin River Delta. The region is defined by its watershed drainage basin, which extends well beyond the immediate bay area to include multiple counties in California. The Mediterranean climate shapes key regional concerns around water, food, and fire management.
activities:
  - Bay Delta Community Learning Ecosystem
  - Bay Delta Asset Mapping
  - Bay Delta Governance Innovation
patterns:
  - Network_Weaving
  - Immersive_Journeys
  - Learning_Programs
  - Systems_and_Resource_Mapping
  - Political_Advocacy
links:
  - https://www.notion.so/c59dc12d6ce14f858e6bfdfbe4fb7d54?pvs=21
  - https://www.youtube.com/watch?v=Vgt9g24gi7Q&t=1s&ab_channel=BioregionalTV
status: ✅ Case Study Completed
---
## Background
In the San Francisco Bay–Sacramento–San Joaquin River Delta bioregion, Coast Miwok and Ohlone peoples and their ancestors sustained relations with the land and water over countless generations—interwoven, like coast redwoods that support one another though their roots are shallow, so the grove stands.

More recently, Peter Berg—an early voice for bioregionalism—made San Francisco a base. In the mid-1980s he convened Bay Area groups to draft the [Green City Program for urban sustainability](https://youtu.be/Vgt9g24gi7Q), published in 1989, and helped organize annual Shasta Bioregion Gatherings across Northern California. Today’s initiatives draw on both Indigenous continuity and that later bioregional lineage.
### Origins and Network
Lawrence Grodeska founded the Bay-Delta Trust, a weaving and convening initiative seeking to improve network coordination and increase regenerative investments in their bioregion. The organization, fiscally sponsored by the Buckminster Fuller Institute, explores new place-based models of pluralistic governance and collaboration.

## Activities
### Bay Delta Community Learning Ecosystem
#Network_Weaving #Immersive_Journeys #Learning_Programs
A strategic network-building initiative that combines monthly community calls highlighting local projects with [Bioregional Explorers Club](https://youtu.be/Vgt9g24gi7Q) field trips to build direct experience of the watershed. The program brings together diverse stakeholders through regular strategy workshops and community gatherings, focusing on building relationships and shared understanding across the bioregion.

### Bay Delta Asset Mapping
#Systems_and_Resource_Mapping
The Trust leads an asset-mapping process that asks: What strengths already exist in this system—institutions, people, projects, built and natural assets—and how can they be named, mapped, and made easier for others to find and build on? Community sessions, evolving digital tools, and ongoing data collection together build a shared picture of capacity across the bioregion.

### Bay Delta Governance Innovation
#Political_Advocacy 
Governance innovation proceeds along four connected lines: partnering with aligned institutions; targeted education for agencies (including taking water-district officials on watershed tours); engaging private landowners in restoration; and experimenting with “partner state”–style arrangements that widen who stewards decisions. The work connects to existing funding streams—such as California’s nature-based solutions programs—while building skills and relationships for bioregional-scale coordination.
## Vision and Legacy
The Trust describes itself as still in a discovery phase: listening, interviewing, and mapping partners with humility before large commitments. The aim is a 10,000-day horizon toward a 100-year vision for the Bay–Delta—a container where anyone can contribute how they imagine quality of life and a livable watershed.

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
