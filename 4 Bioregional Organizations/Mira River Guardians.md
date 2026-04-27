---
id: mira-river-guardians
type: organization
category: Bioregional Organizer
website: https://www.instagram.com/guardioes_do_mira/
description: |
  Mira River Guardians is a collective of concerned inhabitants working to regenerate the Mira River watershed in Portugal by focusing on its potential rather than its problems. Through mapping, relationship-building, and collaborative projects, the Guardians connect diverse stakeholders to create a polycentric network of bioregional stewards addressing desertification and ecological regeneration.
place: Odemira, Alentejo, Portugal
location:
  - 37.6
  - -8.6
bioregional_context: |
  The watershed of the Mira River is one of the regions in Europe that is most at risk of desertification. Located in the Alentejo region of Portugal, this area faces significant ecological challenges from climate change, land use changes, and water scarcity. The Mira River watershed encompasses diverse landscapes and communities, each with unique relationships to the river and its ecosystems.
activities:
  - Social Ecosystem Mapping
  - River Guardians
  - Collaborative Knowledge Projects
patterns:
  - Network_Weaving
  - Social_or_Network_Mapping
  - Geographic_and_Ecological_Mapping
  - Citizen_or_Community_Science
  - Learning_Programs
  - Art_and_Storytelling
links:
  - https://www.canva.com/design/DAGc1cZg818/QTw8PNm_Z6GG98iW_aCqBg/edit
status: ✅ Case Study Completed
---
## Background

The Mira runs through Portugal’s **Alentejo**—a basin of farms, forests, and towns that ranks among Europe’s [areas most at risk of desertification](https://www.canva.com/design/DAGc1cZg818/QTw8PNm_Z6GG98iW_aCqBg/edit). Climate shifts, water scarcity, and land degradation already press the catchment; without deliberate care, dryland dynamics could deepen.

### Origins and Network

In **2019**, residents mobilised under **Project Earth** around a different emphasis: less fixation on damage lists, more attention to **latent potential**—relationships, collaboration, and the distinctive strengths of each village and reach of the river.
## Activities

### Social Ecosystem Mapping
#Social_or_Network_Mapping #Network_Weaving

Early work mapped the **social ecosystem**: who holds stake in the basin, where they operate, and how trust might grow through repeated contact on their own ground. Mapping follows a **“full polycentric”** logic—many centres, each assessed with criteria fitted to local conditions, not one template.

The basin is treated as a mesh of places—schools, municipalities, farms, NGOs, artists, scientists—each a centre of attention and care with different leverage on the river.

### River Guardians
#Governance_Bodies

That differentiated engagement helped turn a loose stakeholder map into a network of **River Guardians**—people and organisations willing to act as bioregional stewards. **Cross-pollination** sessions convene varied actors to compare stories, test shared identity, and build the relationships that precede joint projects.

### Collaborative Knowledge Projects
#Citizen_or_Community_Science #Learning_Programs #Art_and_Storytelling

Three years of mapping fed collaborative projects aimed at regeneration:
- **School workshops** build youth literacy on the river and responsibility for its care.
- **Guided ecological tours** ground understanding in direct experience of the catchment.
- **Citizen science** deepens monitoring literacy and shared ownership of data.
- **Artist residencies** reframe how the watershed is seen and imagined.

Each format stays multi-actor and emerges from prior relationship work rather than top-down design.

## Vision and Legacy

The Guardians treat **potential** as the starting frame: cultivate relationships first, invite many centres rather than one hub, and let regeneration emerge from mutual obligation across difference.

That stance implies more than pipes-and-plants restoration—it implies social ecology: diversity, reciprocity, and networks that behave less like command chains and more like living systems. Desertification risk remains real; the bet is that shared stewardship can meet it without flattening the basin’s varied places.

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
