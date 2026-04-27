---
id: enlivened-cooperative
type: organization
category: Bioregional Organizer
website: https://enlivenedcooperative.org/
description: >
  A global network (with roots in Hawaii) dedicated to reimagining learning, research, and leadership as relational, regenerative practices. Rooted in diverse knowledge systems and shaped by place, the collective designs community-led, cross-cultural learning experiences that support collective action and ecological-cultural renewal.
place: Hawaii, USA
location:
  - 21.3
  - -157.8
bioregional_context: >
  Hawaii Island features diverse ecosystems ranging from true deserts receiving less than 150mm of annual rainfall to some of the wettest locations on the planet. The islands provide an exceptional natural experiment for understanding bioregional relationships due to highly organized and broad environmental gradients.
activities:
  - Hala Traditional Agriculture Mapping
  - Traditional Knowledge in Governance
patterns:
  - Traditional_Ecological_Knowledge
  - Territorial_Zoning
  - Geographic_and_Ecological_Mapping
  - Regenerative_Agriculture
  - Agreements_and_Legal_Instruments
  - Grants_Programs
  - Political_Advocacy
network-affiliation:
links:
  - https://youtu.be/4VG88nc2s6E
status: ✅ Case Study Completed
---
## Background

Hawaii works as a natural laboratory for bioregional thinking: a stationary hot spot built the islands in sequence, so age marches from fresh lava on Hawaiʻi Island to older landscapes such as Kauaʻi, [roughly 5.5 million years old](https://youtu.be/4VG88nc2s6E).

Rainfall and age together produce extreme gradients—from true desert (under about 150 mm of rain a year) to some of the wettest places on Earth [(up to about 6,000 mm annually)](https://youtu.be/4VG88nc2s6E). On Kohala Mountain, one can cross from about 170 mm/year rainfall to about 6,000 mm/year in roughly four hours—much of the planet’s moisture gradient in a single hike.

Those gradients shape soils (Hawaiʻi spans [12 of the 13 global soil orders](https://youtu.be/4VG88nc2s6E)), ecosystems (Hawaiʻi Island alone holds about two-thirds of Holdridge life zones on one island), and high endemism. Human practices and norms have tracked that variety—an illustration of how culture and environment co-evolve.

### Origins & Network

The Enlivened Cooperative is a **worker-owned, not-for-profit ecosocial organization**: members work in different parts of the world, with projects anchored in their own regions. It has roots in Hawaiʻi and operates as a global network for place-based regenerative work.

### Philosophy & Approach

The cooperative **reimagines learning, research, and collaboration** so that people, rooted communities, and organizations can co-build intercultural and ecological worlds. Many members come from teaching and academia while also working with restoration and social movements where they live.

**Core principles** braid cooperativism (worker ownership and cooperative practice), learning with and from living systems (including biomimicry), place-based knowledge, and ecosocial learning and action research—“**enlivening**” how we learn, relate, and inquire.

A central challenge is bridging knowledge systems—scientific, local, and Indigenous—sometimes called “two-eyed seeing.” That work runs into power, history, and colonial legacies; it requires honoring difference while building shared understanding.
## Activities
### Hala Traditional Agriculture Mapping
#Traditional_Ecological_Knowledge #Territorial_Zoning #Geographic_and_Ecological_Mapping
Traditional Hawaiian land management is a layered bioregional system. At broad scale, **moku** were political regions aligned with environmental gradients (temperature, sun, rain), shaping how entire landscapes were used.

Over roughly seven to eight years, a documentation effort has combined those customary frameworks with geospatial analysis to inform present land-use choices. The work maps historical agricultural signals against environmental layers—botanical surveys (including [29,000 kukui trees along the Hāmākua Coast](https://youtu.be/4VG88nc2s6E)), soils, archaeology, archival checks, and modeling at roughly [85% accuracy](https://youtu.be/4VG88nc2s6E). A flagship line traces the **kou** (candlenut-based) system: mapping kukui and breadfruit exposed a sharp break at Laupāhoehoe—breadfruit drops out, kukui patterns and soil fertility shift, coinciding with the boundary (Humuʻula) between the moku of Hilo and Hāmākua. That alignment shows **large-scale land care tracked political lines that themselves tracked ecological gradients—even where drivers such as soil fertility are not obvious on the ground**.

Nested **ahupuaʻa** ran from mountains to sea, often organized around water, so communities could access a wide resource gradient. Finer **kaluulu**-style belts (for example Kona’s breadfruit zone) matched environmental limits and cultural preference.

### Traditional Knowledge in Governance
#Agreements_and_Legal_Instruments #Grants_Programs #Political_Advocacy
The cooperative is entering a **cooperative service agreement with the Natural Resource Conservation Service (NRCS)** so these bioregional models can guide program funding—for example, **funding agroforestry only where traditional practice indicates agroforestry fits**, avoiding projects that mismatch place.

Early thinking also asks how this bioregional lens could inform legislation and public land management in Hawaiʻi today—a bridge from Indigenous and place-based knowledge into contemporary governance.
## Vision and Legacy
The Hala Traditional Agriculture Mapping project demonstrates how Indigenous knowledge systems accurately identified ecological relationships that align with modern scientific measurements, how traditional bioregional management can inform contemporary land use and agricultural funding decisions, and how historical land management systems provide valid frameworks for current environmental stewardship.

This work exemplifies the Enlivened Cooperative's mission of combining knowledge systems—showing how traditional Hawaiian political-ecological management, validated through modern geospatial and archaeological methods, can inform current governance while honoring indigenous knowledge and practices.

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
