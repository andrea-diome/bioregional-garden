---
id: hudson-estuary-resilience-effort
type: organization
category: Bioregional Organizer
website: https://www.herehudsonvalley.org/
description: >
  Supports regenerative transition through a guild-based approach focused on food, shelter, ecology, and culture, working across the Hudson River estuary region to foster local collaboration, fund place-based solutions, and steward long-term bioregional resilience.
place: Hudson River Estuary, New York, USA
location:
  - 41.8
  - -73.9
bioregional_context: >
  The Hudson River Estuary stretches 5,312 square miles from New York City to Troy, a tidal freshwater region hosting rare biodiversity, vibrant communities, and cultural history, but facing threats from pollution, housing crises, and climate impacts like flooding and sea level rise.
activities:
  - Pollinate HV
  - Library of Local Network
  - Guild System Development
  - Hudson Valley Bioregional Trust & Fund
  - HERE Magazine
  - Bioregional Congress
patterns:
  - Network_Weaving
  - Governance_Bodies
  - Investment_Vehicles
  - Grants_Programs
  - Resource_Hub
  - Citizen_or_Community_Science
  - Art_and_Storytelling
  - Congressing_and_Events
network-affiliation:
  - "[[BioFi Project]]"
links:
  - https://youtu.be/YPJ2Thbgbdc
status: ✅ Case Study Completed
---
## Background

Lenape tradition names part of this estuary **Mawa**—a meeting place. The Hudson is a tidal freshwater wedge where Adirondack runoff meets Atlantic salt: twice daily the current reverses. It is also a social crossroads—Appalachian uplands, farms and cities, global diplomacy at the river’s mouth.

The estuary covers [5,312 square miles from upper Manhattan to Troy](https://youtu.be/YPJ2Thbgbdc)—HERE’s home ground for shared bioregional work. Most of the basin lies in New York, with extensions into Connecticut, New Jersey, and Massachusetts. It holds [roughly 200 fish species, 19 rare-bird types, 140 rare plants, and 11 significant biodiversity areas](https://youtu.be/YPJ2Thbgbdc)—and figures in the early U.S. conservation story. The Appalachian Trail’s 2,000-mile route crosses the region, drawing long-distance hikers each year.

Pressures include pollution affecting [drinking water for more than 100,000 people](https://youtu.be/YPJ2Thbgbdc), combined sewer overflows, flood and sea-level risk, housing stress, invasives, and—less visible to many—rising forest-fire exposure in the Northeast.

### Origins and Network

The Hudson Estuary Resilience Effort (HERE) grew out of **Partners for Climate Action Hudson Valley**. For roughly five years, that collaboration concentrated grants on four interlinked domains—ecology, food, culture, and shelter—testing how place-based funding could track cross-cutting resilience in the estuary. HERE carries that guild-shaped logic forward as its own organising frame.
## Activities
### Pollinate HV
#Citizen_or_Community_Science

The group first mapped pollinators most at risk in the estuary watershed, then published practical guidance at pollinatehv.org. Local ecotypic seed—genotypes matched to the basin—was scarce, so they partnered with Hudson Valley Seed Company to produce it. Those seeds now move through the Library of Local network.
### Library of Local Network
#Resource_Hub

**Library of Local** now spans [17 library sites](https://youtu.be/YPJ2Thbgbdc) across the watershed, lending native seed, tools, and materials where people already gather. Seed is also sold commercially, but libraries widen access and strengthen civic ties. Small grants help residents install native plantings on private land.
### Guild System Development
#Governance_Bodies #Network_Weaving
Through the BioFi Cultivator programme, HERE began convening **guilds**: networks of connectors and practitioners who name priority issues, commission studies, and steer funding. Four guilds are forming, each targeting [at least about $1 million](https://youtu.be/YPJ2Thbgbdc) in community-directed capital—decisions kept close to the problem.

**Food** tackles food-system priorities; **Shelter** addresses housing affordability and its overlap with climate vulnerability; **Ecology** coordinates forest health, invasives, deer, and rising fire risk in the Northeast; **Culture** holds a regenerative cultural thread so food, shelter, and ecology do not drift into silos.
### Hudson Valley Bioregional Trust & Fund
#Grants_Programs #Investment_Vehicles
A Hudson Valley **trust and philanthropic fund** is being built to move money through the guilds. Convenings have begun; fundraising is aimed so each guild can steward at least roughly **$1 million**, with allocation led by people closest to the issues.
### HERE Magazine
#Art_and_Storytelling

A print magazine, **Here**, is planned to carry reporting and narrative from across the estuary—helping readers see the watershed as connected systems rather than isolated issues. **behow.org** serves as the public hub for guilds, fund news, and convenings.
### Bioregional Congress
#Congressing_and_Events

In **October 2025**, HERE convened a bioregional congress with all guilds—food, shelter, ecology, and culture—bringing together the range of voices and capacities active across the estuary.

## Vision and Legacy

HERE treats the tidal Hudson as both ecology and social infrastructure: guilds, fund, and narrative media as ways to align regeneration with the communities who live here.

The aim is organising and capital that stay near the problem—**here**, in the estuary’s “meeting place.” A timeline ties guild development, fund-building, and congress to a single transition strategy: local action linked to regional-scale resilience.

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
