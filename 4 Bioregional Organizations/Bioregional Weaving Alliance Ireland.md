---
id: bioregional-weaving-alliance-ireland
type: organization
category: Bioregional Organizer
website: https://bioregion.ie/
description: |
  BWL South East Ireland is a bioregional initiative functioning as a transition hub, learning centre, and living lab. It brings together a network of Irish stakeholders, partners, and the living systems of the region itself. Established as a non-profit in 2022 and formally constituted in 2024.
place: County Waterford, Ireland
location:
  - 52.3
  - -7.2
bioregional_context: |
  The bioregion is centered around the Bride Valley in Ireland and includes the village of Dunhill, which is part of the Copper Coast UNESCO Geopark. The landscape is primarily agricultural, with a mix of dairy farms, grazing lands, and areas being transformed for nature conservation.
activities:
  - Family Land Biodiversity Index
  - Sustainable Dairy Index
  - Dunhill Ecopark Development Initiative
  - Regenerative Agriculture Demonstration Network
  - Waterford Bioregional Mapping
  - Bioregional Basic Income
patterns:
  - Territorial_Zoning
  - Regenerative_Agriculture
  - Results_Based_Mecanisms
  - Ecological_Monitoring
  - Socioeconomic_Indicators
  - Value_Chain_Development
  - Demonstrator_Site
  - Cultural_Hub_or_Learning_Center
  - Peer_Learning
  - Geographic_and_Ecological_Mapping
  - Social_or_Network_Mapping
  - Citizen_or_Community_Science
  - Universal_Basic_Income
  - Grants_Programs
network-affiliation:
  - "[[Bioregional Weaving Labs]]"
links:
  - https://bioregion.ie/
  - https://www.youtube.com/watch?v=i5GEa804rO0
  - https://bioregion.ie/bioregional-finance/
status: ✅ Case Study Completed
---

## Background

The Bride Valley, which is part of the Copper Coast UNESCO Geopark, is characterized by a primarily agricultural landscape—a mix of dairy farms, grazing lands, and areas being transformed for nature conservation. Multiple generations of family farms form the backbone of the local economy, creating a context where sustainable transitions must work with existing farming communities rather than replacing them.

### Origins and Network

The Bioregional Weaving Alliance Ireland (BWA Ireland) is a bioregional initiative functioning as a transition hub, learning centre, and living lab. Established as a [non-profit in 2022](https://youtu.be/i5GEa804rO0), the organization brings together a network of Irish stakeholders, partners, and the living systems of the region itself. 

The organization is involved in a 'deep demonstration' partnership with the Irish government to test landscape approaches to the future of sustainable dairy, positioning them to establish the Bioregional Weaving Alliance as an entity designed to support learning and initiatives leading to bioregional regeneration, restoration, and protection, especially in the South East.

## Activities

### Family Land Biodiversity Index

#Regenerative_Agriculture #Results_Based_Mecanisms #Ecological_Monitoring
A project involving [43 farmers](https://youtu.be/i5GEa804rO0) with the goal of ensuring at least 10% of farmland is dedicated to biodiversity while maintaining farm viability. To this end, they developed the **Family Land Biodiversity Index (FBI)**, a tool designed to reward farmers for ecological stewardship. 

Unlike traditional conservation schemes that rely on static subsidies for setting aside land, the FBI is a results-based incentive system with four components: biodiversity survey, farm-specific biodiversity plans, annual biodiversity scoring, and results-based payments. The project developed a digital tools to accurately measure space for nature on farms and verify the ecological quality of these areas.

The outcomes of the project were exciting. Farmers reported [5–10% revenue increases](https://youtu.be/i5GEa804rO0) through diversified income sources, such as agroforestry and eco-tourism. The 43-farm discussion group created a strong social fabric, and even neighboring farms started creating their own habitat corridors. This created biodiversity gains including pollinator population recovery, recovery of ground-nesting bird species, and improved soil health. The FBI model is now being considered for wider agricultural policy reforms at the national and EU level.

### Sustainable Dairy Index

#Regenerative_Agriculture #Socioeconomic_Indicators
Building on the FBI system, the team developed the **Sustainable Dairy Index**, a systematic effort to redefine success metrics in dairy farming by integrating environmental and social returns alongside financial ones. The program introduces frameworks for measuring social contributions, recognizing that when farmers depend on other farmers, they create circular economies and sustainable economies. 

### Dunhill Ecopark Development Initiative

#Value_Chain_Development #Demonstrator_Site #Cultural_Hub_or_Learning_Center
Dunhill Ecopark is a community-scale hub meant to combine living, working, learning, and enterprise: roughly [38 businesses](https://youtu.be/i5GEa804rO0) already operate on-site, with education spaces anchoring how people encounter regenerative agriculture and reflect on environmental, social, and economic impacts together.

A planned on-site milk-processing facility would keep more value from regenerative dairy in the territory—linking premium products to fair returns for farmers. The hub mixes earned income, grants, and investment so the site can stay viable while the model is tested at scale.

### Regenerative Agriculture Demonstration Network

#Regenerative_Agriculture #Demonstrator_Site #Peer_Learning
Demonstration farms knit neighboring holdings into a learning network—sharing practices and materials in place. One early experiment uses waste wool as mulch around aronia berries. The longer-term bet is that these sites become reference points: for farmers trying new crops, for visitors relearning relationships to food and land, and for shifts in what people grow, buy, and expect from the landscape.

### Waterford Bioregional Mapping

#Geographic_and_Ecological_Mapping #Social_or_Network_Mapping #Citizen_or_Community_Science
Mapping work combines science and lived attachment. Participatory workshops ask residents where they feel emotionally tied to the territory; those insights layer onto geological base maps of river basins and land use. In the Anne Valley, community-led water-quality monitoring adds ground-truth to institutional data. Throughout, the process engages Gaeltacht na nDéise (Irish-speaking Waterford) so language and culture stay visible in how the bioregion is drawn and discussed.

### Bioregional Basic Income

#Universal_Basic_Income #Grants_Programs

Livelihoods tied only to thin margins and short contracts rarely leave air for the slow work of feeding a watershed. **Bioregioning South East Ireland** is testing whether a regular, place-aware stipend can function less like a handout and more like infrastructure. In **August 2025** they launched what the alliance calls the **first Bioregional Basic Income** it knows of anywhere, paid to **Roger Ahern**, who grows food under **Greenman’s Garden** in the bioregion’s west and already moves between market beds and mentoring roles on sites such as **Bushy Park**—so the pilot lands inside a living food web rather than on a blank slate. The same thread runs through Ireland’s wider experiments with basic income in the arts and on farms, and through emerging research partnerships; how money, land, and learning are being braided together unfolds as part of their [bioregional finance](https://bioregion.ie/bioregional-finance/) work.

## Vision and Legacy

Through their deep demonstration partnership with the Irish government and their portfolio of initiatives, BWA Ireland is positioned to serve as a vessel for change—inspiring farmers, communities, and visitors to participate in regenerative practices that benefit nature, farmers, economy, and inspiration. The work demonstrates how locally-driven initiatives can scale up through policy influence (as with the FBI model), while maintaining strong community roots and collaboration at the bioregional level.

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

