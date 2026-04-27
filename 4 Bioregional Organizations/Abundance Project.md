---
id: abundance-project
type: organization
category: Bioregional Organizer
website: https://coda.io/@sog/valley-of-grace/the-abundance-project-20
description: The Abundance Project in the Valley of Grace is working to create a living laboratory of different kinds of economies incentivizing all kinds of regenerative activities. Located in Western Cape, South Africa, the initiative addresses deep racial tensions from apartheid, climate change impacts from deforestation, and the challenge of building regenerative systems through a stewardship-based approach rather than ownership models.
place: Valley of Grace, Western Cape, South Africa
location:
  - -34.1
  - 18.3
bioregional_context: |
  The Valley of Grace is located at the southernmost tip of Africa, where the two oceans meet, about 90 minutes west of Cape Town. The valley is part of the Breede River Valley, with the specific area of focus being 10,000 hectares with 25,000 people from very different socioeconomic backgrounds. The region has experienced dramatic climate change due to deforestation, converting from indigenous forest to commercial farming, which has changed rainfall patterns from gentle winter rain to heavy downpours and regular floods.
activities:
  - Community Reconciliation and Forgiveness
  - Watershed Restoration Planning
  - Land Stewardship Tokenization
patterns:
  - Community_Reconciliation
  - Network_Weaving
  - Watershed_Repair
  - Systems_and_Resource_Mapping
  - Collective_Ownership_Models
network-affiliation:
  - "[[BioFi Project]]"
links:
  - https://youtu.be/RhXCT1toHIs
status: ✅ Case Study Completed
---

## Background
At the southernmost tip of Africa, about 90 minutes west of Cape Town, the Valley of Grace lies where two oceans meet. It is a bounded area of [10,000 hectares with 25,000 people](https://youtu.be/RhXCT1toHIs) across a wide socioeconomic range—from the poorest to the wealthiest. The valley sits on the Raft River (*Rafson*, “river without end”) and contains six small towns within the wider Breede River Valley.

Roughly a century or two ago, much of the south was indigenous forest. The plateau stands between [1,200 and 1,500 meters](https://youtu.be/RhXCT1toHIs); coastal air moved over the trees, forest spores encouraged condensation at low altitude, and the region had a Mediterranean pattern of soft winter rain. Commercial farming replaced much of that forest, weakening the condensation cycle: air recirculates over the ocean, atmospheric moisture builds, and the valley now sees heavy downpours and floods instead of gentle winter rain.

European mission presence began in 1737; in 1838 the valley hosted the first teachers’ training college in Africa. The twentieth century layered apartheid onto that landscape—the 1913 Natives Land Act barred non-white people from buying land across southern Africa; the 1950 Group Areas Act restricted where people could live regardless of ownership, segregating communities and driving forced removals in the 1960s. Many people of Khoisan heritage were displaced from land now occupied by white residents; well-meaning environmental work led by white outsiders can meet deep resentment.

### Origins and Network
The work began with one aim: to become a living laboratory of economies that reward many kinds of regenerative activity. It has been a [10-year journey](https://youtu.be/RhXCT1toHIs). An organization leads a structured process to bring the community together; [four workshops](https://youtu.be/RhXCT1toHIs) have been held so far. Progress is uneven, but gathering the whole community has mattered a great deal.
## Activities

### Community Reconciliation and Forgiveness
#Community_Reconciliation #Network_Weaving
In 2023, church leaders across the valley met together for the first time—no small feat, since many congregations would not previously share a building. By mid-2024, representatives from that gathering were each tied to an initiative in the valley—early childhood, food gardens, animal welfare, and more—another first in the historical record they can find for such a cross-cutting assembly.
### Watershed Restoration Planning
#Watershed_Repair #Systems_and_Resource_Mapping
The team mapped “blue” and “green” zones along the river. Blue zones slow runoff from the mountains so water seeps into soil instead of stripping topsoil into the channel. Green zones target restoring the forests that once helped condense rain at lower altitude before air rose onto the plateau—part of reclaiming the gentler winter rains lost to flood-prone weather under current land use.
### Land Stewardship Tokenization 
#Collective_Ownership_Models 
The valley’s original Khoisan inhabitants are described as sustaining one of the world’s longest-lived values-based societies, contrasted with class-based society elsewhere: ownership anchors class relations, while stewardship anchors a values-based orientation.

Much of the land sits in a trust: more than a century ago the original farm purchaser placed part of the property in trust. The project explores **tokenizing** a portion of that land—linking tokens to stewardship rather than private ownership of the parcel. Buying a token ties investment to whether on-the-ground work improves agreed progress indicators (soil, water, air, social outcomes); token value rises or falls with that performance. Tokens can be traded, but the underlying land remains in the trust and cannot be sold as conventional property—stewardship is protected before tokenization is even attempted.

Discussions advanced, then stalled: a [listing fee of $226,000](https://youtu.be/RhXCT1toHIs) was not justifiable against other uses of the same funds (restoration, planting). If tokenization and legal framing succeed on this tract, however, roughly [20,000 hectares](https://youtu.be/RhXCT1toHIs) could follow—unlocking leverage beyond what a single $226,000 restoration budget would typically yield.
## Vision and Legacy
Work continues through workshops and joint processes; convening the community still outpaces the pace of structural change. The forgiveness process runs on both sides of the racial divide that has most constrained the initiative.

Funding remains difficult. Time in family offices and with insurers seeking models to lower their risk has not yet yielded a mechanism that fits the valley’s model. The objective is unchanged: a living laboratory of economies that incentivize regenerative activity across the Valley of Grace.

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
