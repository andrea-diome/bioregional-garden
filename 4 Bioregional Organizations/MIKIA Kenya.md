---
id: mikia-kenya
type: organization
category: Bioregional Organizer
website: https://youtu.be/RhXCT1toHIs
description: >
  My Indigenous Knowledge in Action (MIKIA) works to document, preserve, and regenerate indigenous knowledge in Northern Kenya, particularly among Maasai pastoralist communities. Through intergenerational knowledge transfer, integration with scientific knowledge, and community-led initiatives, MIKIA supports climate resilience, biodiversity conservation, and indigenous self-determination.
place: Northern Kenya
location:
  - 1.5
  - 37.0
bioregional_context: >
  Northern Kenya encompasses vast pastoralist landscapes where indigenous Maasai communities have lived for generations. This region faces severe climate change impacts, with communities experiencing increasing droughts, changing rainfall patterns, and ecosystem degradation. The landscapes are interconnected across national borders, with traditional migration routes and wildlife corridors that have been disrupted by conservation fencing and development.
activities:
  - Decolonizing Human-Wildlife Conflicts
  - Indigenous Taxonomy & Zoonosis
  - Indigenous Learning Centers and Mapping
patterns:
  - Traditional_Ecological_Knowledge
  - Learning_Programs
  - Geographic_and_Ecological_Mapping
  - Cultural_Hub_or_Learning_Center
  - Habitat_Connectivity
links:
  - https://youtu.be/RhXCT1toHIs
status: ✅ Case Study Completed
---
## Background

Northern Kenya’s Maasai pastoralists have long moved with seasonal grass, water, and wildlife—knowledge and practice tuned to semi-arid rangelands. That social–ecological system is under strain.

Climate change brings deeper droughts, erratic rains, and degraded range. Mobility in search of pasture raises friction with other users, access barriers, and safety risks. Conservation fencing has sliced migration routes; elephants and people are squeezed into tighter spaces, inflating conflict. Meanwhile, expert-led fixes sometimes sideline intergenerational methods that treat people, livestock, and wildlife as one connected landscape.

### Origins and Network

**My Indigenous Knowledge in Action** ([MIKIA](https://youtu.be/RhXCT1toHIs)) takes its name from a Maasai phrase meaning, roughly, **“don’t take me away”**—a plea to keep Indigenous knowledge present. Transmission practices are themselves threatened; if they erode, so does the chain from elder to child.

MIKIA documents, safeguards, and revives knowledge through intergenerational exchange and deliberate pairing of Indigenous and scientific insight. Founder **Ramson Karmushu** works from within Maasai communities in Northern Kenya toward land use that keeps biodiversity and livelihoods viable across coming decades.
## Activities
### Decolonizing Human-Wildlife Conflicts
#Traditional_Ecological_Knowledge #Habitat_Connectivity

Conflict-reduction programmes often lean on technical packages while understating long-standing Maasai practices. In MIKIA’s documentation, fence-heavy conservation has blocked elephant corridors, concentrated animals and people, and **raised** rather than lowered incidents. When Indigenous knowledge is sidelined, communities may be pushed toward lethal or noisy deterrents instead of approaches grounded in landscape relationships.

### Indigenous Taxonomy & Zoonosis
#Traditional_Ecological_Knowledge #Learning_Programs

One line of work compiles an **Indigenous taxonomy** guide—how Maasai classify and relate to plants, animals, celestial bodies, and weather signs as predictive tools.

A parallel track examines **zoonotic disease** through Indigenous lenses: how illness was understood to move among wildlife, livestock, and people, and how colonial-era shifts toward pharmaceutical reliance changed prevention and care.

### Indigenous Learning Centers and Mapping
#Geographic_and_Ecological_Mapping #Cultural_Hub_or_Learning_Center

With two communities, MIKIA supports mapping of degraded habitat, water access, and human–wildlife hotspots—data owned and narrated by residents for advocacy and planning.

**Indigenous Learning Centers** combine elder–youth teaching, modest museum functions that can generate income, and women-led enterprise space—designed to stay under community title and community governance so knowledge does not become an external asset class.

## Vision and Legacy

MIKIA’s programme mix—centres, maps, and intergenerational curricula—treats Indigenous knowledge as something to **keep**, not extract or replace. The horizon is stronger self-determination for Maasai institutions and lifeways, with customary and scientific knowledges held in deliberate conversation rather than substitution.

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
