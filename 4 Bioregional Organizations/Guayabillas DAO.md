---
id: guayabillas-dao
type: organization
category: Bioregional Organizer
website: 
description: >
  Pioneers a regenerative governance and financing model using blockchain technology for community-led conservation and restoration in the CABR biodiversity hotspot, combining participatory design, nested governance structures, and innovative funding mechanisms.
place: Guayabillas de Pacto, Bolívar, Cauca, Colombia
location:
  - 2.0
  - -77.0
bioregional_context: >
  The CABR (Chocó-Andean biodiversity region) is a globally important biodiversity hotspot facing deforestation, degradation from unsustainable agriculture, and limited governance capacity at local levels, requiring new approaches to conservation financing and community empowerment.
activities:
  - Storying Guayabillas
  - DAO Design
  - NFTree Conservation Payments
  - Landscape Planning and Pattern Language
  - Project Development
patterns:
  - Storying_Place
  - Governance_Bodies
  - Commons_Governance_Protocols
  - Participatory_Planning_and_Strategies
  - Geographic_and_Ecological_Mapping
  - Vegetation_Planting
  - Results_Based_Mecanisms
  - Grants_Programs
  - Knowledge_Artefacts
network-affiliation: []
links: []
status: ✅ Case Study Completed
---
## Background
Guayabillas de Pacto sits in the Chocó-Andean Biodiversity Region, a globally important biodiversity hotspot facing deforestation, degradation from unsustainable agriculture, and limited governance capacity at local levels. 
### Origins and Network
Traditional conservation models often rely on external organizations managing funds and making decisions for communities, creating dependency and limiting local agency. The Guayabillas DAO project emerged to address core challenges: how can communities gain real governance power over funding and priorities? How can individual conservation actions be connected to collective regenerative work? How can innovative financing mechanisms support community-led regeneration while ensuring transparency and accountability?

Through a pioneering approach that combines participatory design, blockchain-based governance, and novel funding mechanisms like NFTree conservation payments, the project demonstrates how local communities can manage their own regenerative work with both autonomy and transparency—proving that community-led conservation can be both effective and sustainable.

## Activities
### Storying Guayabillas
#Storying_Place

In May 2024, a three-day onboarding in Guayabillas blended participatory codesign with technical and narrative grounding. Using the Story of Place™ sequence, facilitators led storytelling, mapping, and dialogue: tracing flows such as water, wildlife, and forest corridors; reviewing land-use history and migration; naming values and priorities; and agreeing what “regeneration” should mean locally. That shared story became the reference for the DAO’s purpose, funding rules, and project priorities.
### DAO Design
#Governance_Bodies #Commons_Governance_Protocols
Design work mapped stakeholders, translated customary decision-making into written protocols, tested tools (WhatsApp polls for low-friction votes; DAODAO training for on-chain transparency), and iterated charters for how proposals are built, voted, and executed.

The first two tiers of a nested structure are live: 
- **Stakeholder DAOs** (organised groups such as ASOMEG and the Water Board) submit proposals and vote
- **Community DAO (Guayabillas DAO)** allocates funds with representatives from each stakeholder group. 
- Upper tiers are scoped but not launched.

Off-chain practice uses WhatsApp, assemblies, and paper or oral records where needed. On-chain, a DAODAO instance logs proposals, votes, and treasury moves; Carolina Davalos acts as a human oracle, posting community decisions so participants are not required to run wallets themselves. A Notion wiki holds governance records, training material, charters, planning tools, and spatial/MRV documentation.
### NFTree Conservation Payments
#Results_Based_Mecanisms
Landowners with at least **30%** native forest cover could join **NFTree** incentives run by Fundación Futuro: ex-post payments after verified protection, checks with remote sensing and field visits, parcels tokenised as NFTs so payments track specific land, and a share of proceeds or match money flowing to the DAO treasury. Individual conservation rewards and collective treasury growth reinforce each other.
### Landscape Planning and Pattern Language
#Geographic_and_Ecological_Mapping #Participatory_Planning_and_Strategies #Vegetation_Planting
During onboarding, participants used cadastral sheets and community-scale maps of forest, slope, erosion risk, and connectivity to relate regeneration choices to parcel-scale management.

Joint planning flagged priority zones—unstable slopes, riparian corridors, connectivity gaps—and paired them with a pattern vocabulary: swales and vetiver for erosion, agroforestry on degraded pasture, buffers near intakes. The aim was landscape literacy: seeing each plot as part of a larger system and preparing evidence for later DAO proposals.
### Project Development
#Grants_Programs #Knowledge_Artefacts
A project pipeline spells out phases from idea to delivery and what evidence each stage requires. The first proposal funded by Guayabillas DAO was school water infrastructure: raised by a stakeholder DAO, approved by WhatsApp poll, paid from the **$5,000** community treasury, and recorded on DAODAO and Notion—an end-to-end test of proposal, vote, spend, and documentation.

## Vision and Legacy

The DAO is operational under local stewardship. Training stresses both off-chain and on-chain practice, with smartphones and WhatsApp lowering technical barriers and deliberate outreach to women, elders, and youth.

The pilot is meant to scale across neighbouring communities and parishes—nested governance that can link smallholder practice to wider ecological and finance systems.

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
