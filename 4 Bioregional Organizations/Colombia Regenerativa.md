---
id: colombia-regenerativa
type: organization
category: Bioregional Organizer
website: https://www.colombiaregenerativa.org/
description: >
  A network of regions working from the grassroots level to promote ecological restoration and agroecological production, focusing on returning fertility to soil and communities. The initiative collaborates with the Global Network of Regenerative Communities to share knowledge and experiences with other regions worldwide, particularly in Latin America.
place: Colombia
location:
  - 4.7
  - -74.0
bioregional_context: >
  Colombia encompasses diverse bioregions from Andean mountains and valleys to Caribbean and Pacific coastlines, Amazon rainforest, and extensive plains. This megadiverse country faces significant challenges from deforestation, soil degradation, and climate change impacts.
activities:
  - Network Building and Learning Exchange
  - Three Rings Evaluation Process
  - Virtual Gaia Digital Mapping Platform
  - Bioregionalization Course Development
patterns:
  - Systems_and_Resource_Mapping
  - Network_Weaving
  - Peer_Learning
  - Geographic_and_Ecological_Mapping
  - Knowledge_Artefacts
  - Learning_Programs
network-affiliation:
links:
  - https://youtu.be/R0G68ROe3U8
status: ✅ Case Study Completed
---
## Background
Colombia stands as one of the world's most megadiverse countries, encompassing dramatically varied bioregions that range from Andean mountain systems and high-altitude valleys to Caribbean and Pacific coastlines, dense Amazon rainforest, and vast eastern plains. This biological and cultural richness has made Colombia home to extraordinary biodiversity and dozens of Indigenous and Afro-Colombian communities who have stewarded these lands for millennia.

Yet this same diversity faces mounting pressure. Decades of deforestation, soil degradation, extractive economies, and climate change impacts have placed immense strain on Colombia's ecosystems and the communities that depend on them. As the country commits to reducing greenhouse gas emissions by 50% by 2030, the need for regenerative approaches that restore both land and communities has never been more urgent.
### Origins and Network
Colombia Regenerativa emerged from a [vision to unite bioregions](https://youtu.be/R0G68ROe3U8) across the country and generate impact at a national scale. While each region maintains its unique identity and grassroots connection, the initiative seeks to give impulse to a broader narrative about bioregionalization.

<iframe src="https://www.google.com/maps/d/embed?mid=1bvNxdorYfqTFzCwD6ZqPr2B6BcLuv8t5&ehbc=2E312F" width="640" height="480"></iframe>
### Philosophy & Approach
The organization bases its work on Eduardo Muñoz's regenerative development model, which centers Mother Earth as the foundation of the bioregion. This model recognizes that personal and spiritual connections flow outward to create governance and regenerative economic systems that operate in cycles within a territory, fundamentally about the connection between territories and people. This grounding in regenerative principles distinguishes Colombia Regenerativa from conventional development approaches, honoring what life itself is revealing about how to thrive in each place.

## Activities
### Network Building and Learning Exchange
#Network_Weaving #Peer_Learning
A network structure has formed organically: the team **connects organizations and actors** running regenerative initiatives—in any dimension—to **bioregional networks inside Colombia** and to the **Global Network of Regenerative Communities**, so lessons travel horizontally rather than staying project-bound. Colombia Regenerativa still convenes **bioregion-to-bioregion** exchanges and, through the global network, links especially with peer processes in Latin America.
### Three Rings Evaluation Process
#Systems_and_Resource_Mapping
In 2021, Colombia Regenerativa undertook a systematic evaluation process with [seven bioregions across Colombia](https://youtu.be/R0G68ROe3U8). This evaluation used a "three rings" model where the past forms the first ring, the present the second ring, and the future the third ring, with each bioregion collectively determining their position on a scale.

The evaluation framework spans six general categories that emerged from the bioregions' own experiences: governance (how decisions are made collectively), economics (how resources are stewarded and exchanged), ecosystem management (how lands and waters are cared for), cultural identity (how traditions and knowledge are preserved), community health (how relationships and wellbeing are nurtured), and education (how knowledge is transmitted across generations).

The process was deliberately collective, with each region determining which actions were being taken across these categories. By 2023, bioregions engaged in self-evaluation while referencing what others were doing, enabling learning between bioregions. This cross-regional learning became one of the most valuable aspects of the process.

An interesting pattern emerged from the 2023 evaluation: two regions—Rio Bolo (a farm region along a river) and Q'uena (an Indigenous bioregion)—evaluated themselves lower than two other bioregions that have more rural populations. The higher-scoring regions also attract people from cities who go to these territories to promote regeneration. These patterns reveal important dynamics: urban-rural connections can accelerate regenerative work, but Indigenous and traditional farming communities may have different timelines and metrics for success. 

### Virtual Gaia Digital Mapping Platform
#Geographic_and_Ecological_Mapping #Knowledge_Artefacts
Colombia Regenerativa is developing Virtual Gaia, a collaborative project with Costa Rica to create a digital mapping platform where all bioregions in a country—or anywhere on the globe—can be localized. The platform will enable users to visualize evaluations, ecosystems, mapping, and community work on a digital globe.

Currently, the team is mapping new initiatives that want to be regenerative or are in the process, including personal and private initiatives that aren't yet formal bioregions. This mapping helps identify where regenerative momentum is building and where connections might be strengthened.
### Bioregionalization Course Development
#Learning_Programs
Recognizing the need for broader learning, Colombia Regenerativa is developing a course in bioregionalization where conversations serve as a fundamental design element. The goal is co-creating these bioregionalization processes alongside regenerative governance with a school of governance, enabling communities to deepen their local organization.

## Vision and Legacy
Financing regeneration remains the hardest gap: capital exists, but channels rarely reach living landscapes. The team describes a possible **opening**—a way to [“touch the membrane”](https://youtu.be/R0G68ROe3U8) between financial abstraction and concrete bioregional work—so resources can flow toward repair without pretending ecosystems are ordinary assets.

Discussion keeps returning to **capacity and governance**: not only technical “ecosystemic assistance,” but investment in how communities assemble, decide, and hold territory—with social, governance, and economic processes aligned to planetary limits rather than extractive defaults.

Across evaluation, mapping, education, and experiments in finance, Colombia Regenerativa is weaving a vision of **many bioregions** contributing national resilience—where diversity of place becomes a source of wisdom instead of a ledger of loss.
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
