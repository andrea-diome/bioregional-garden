---
id: huwa-karu-intercultural-reserve
type: organization
category: Bioregional Organizer
website: https://www.instagram.com/mapuhunikuin/
description: >
  HKY Intercultural Reserve is an Indigenous-led nonprofit initiative in Huni Kuin territory, dedicated to restoring Amazonian ecosystems while preserving and celebrating Huni Kuin culture. It aims to create sustainable livelihoods through agroforestry and cultural revitalization.
place: Acre, Brazil
location: [-8.8, -70.3]
bioregional_context: >
  Situated in the Brazil-Peru border region of Acre, this area is part of the western Amazon and home to rich biocultural diversity. It faces threats from deforestation, extractive industries, and cultural erosion, with significant potential for regenerative Indigenous stewardship.
activities:
  - Native Crop Regeneration and Supply Chain Development
  - Youth Agroforestry and Cultural Training Program
  - Native Tree Reforestation Campaign
  - Sustainable Ethnobotanicals Research Program
  - Huni Kuin Intercultural Exchange Hub
patterns:
  - Traditional_Ecological_Knowledge
  - Regenerative_Agriculture
  - Value_Chain_Development
  - Vegetation_Planting
  - Seeds_and_Nurseries
  - Learning_Programs
  - Knowledge_Artefacts
  - Cultural_Hub_or_Learning_Center
  - Visitor_Experiences
network-affiliation:
  - "[[BioFi Project]]"
links:
  - https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject
  - https://docs.google.com/presentation/d/1VXzDAQLXPgoaNgo0Nzb0RlUfpjPUWOql69qagKkHKF0/edit?usp=sharing
status: ✅ Case Study Completed
---
## Background

Along the Brazil–Peru border in Acre, Huni Kuin communities have long stewarded Amazon forest. About [19,000 Huni Kuin](https://youtu.be/YPJ2Thbgbdc) people live across **12** reserves here, carrying shamanic practice, arts, and deep ecological knowledge—experience that matters for biocultural futures across the western Amazon.

Threats include illegal clearing, timber extraction, conventional agriculture, soil loss, and hunting pressure—forces that can displace communities from territory. At the same time, roughly [107,000 ha of unprotected land](https://youtu.be/YPJ2Thbgbdc) in the area could host regenerative models able to spread more widely in the basin.

### Origins and Network

Huwa Karu Intercultural Reserve forms around a dual aim: sustain Huni Kuin culture and spirituality while restoring forest ecosystems. **Mapu Huni Kuin**, spiritual leader and president of the Indigenous Association Yoshibu, is a visible advocate—linking political voice, ceremony, and defence of territory.

The mission is intergenerational self-sufficiency through viable enterprises rooted in Huni Kuin lifeways and adequate infrastructure—starting with wild cacao and wild pepper harvest and trade, strengthening identity, and applying forest coexistence knowledge to habitat recovery and cultural sovereignty.
## Activities

### Native Crop Regeneration and Supply Chain Development
#Regenerative_Agriculture #Value_Chain_Development #Traditional_Ecological_Knowledge
Wild cacao and wild pepper anchor the model—food and medicine—restoring degraded forest while standing up processing and trade. Early revenue is meant to keep operations on the ground.

Economic integration targets [agroforestry on an initial ~2,200 ha](https://youtu.be/YPJ2Thbgbdc), processing infrastructure, and a demonstrator that forest-based communities can earn livelihoods while protecting and restoring land. Pepper and cacao are the live cases; a later phase may extend toward ethnobotanical products.
### Youth Agroforestry and Cultural Training Program
#Learning_Programs

A training arc aims to [reach more than 500 Indigenous youth](https://youtu.be/YPJ2Thbgbdc) in agroforestry, ecology, and cultural practice—passing knowledge between generations and preparing leaders who can govern territory regeneratively while identity stays central.
### Native Tree Reforestation Campaign
#Vegetation_Planting #Seeds_and_Nurseries #Traditional_Ecological_Knowledge
A long-horizon campaign targets [749,000+ native trees](https://youtu.be/YPJ2Thbgbdc) on degraded ancestral land—guided by Indigenous ecological knowledge, aimed at biodiversity, food sovereignty, and climate resilience. Delivery includes nurseries, a core field team, ecological assessment, and harvest rules aligned with forest health.
### Sustainable Ethnobotanicals Research Program
#Knowledge_Artefacts
#Traditional_Ecological_Knowledge

**SERP** documents and studies ethnomedicines and native forest foods—safeguarding ancestral healing knowledge and testing regenerative health products. It supports cultural revitalisation and could widen the enterprise beyond annual crops when the knowledge base matures.
### Huni Kuin Intercultural Exchange Hub
#Cultural_Hub_or_Learning_Center #Visitor_Experiences
A planned hub would host respectful cultural tourism—lodging, guided visits, and teaching grounded in Huni Kuin cosmology and restoration work—so outsiders can witness progress, diversify income, and build accountable cross-cultural relationships.

## Vision and Legacy

The reserve is assembling a capital plan toward a [$3.75 million, multi-tier allocation](https://youtu.be/YPJ2Thbgbdc) for restoration, enterprise integration, and the hub. Success is measured partly in replication: a model other Amazon forest communities might adapt—showing that agroforestry rooted in Huni Kuin practice can regenerate ecosystems and livelihoods together, with sovereignty and territory protection moving in parallel.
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
