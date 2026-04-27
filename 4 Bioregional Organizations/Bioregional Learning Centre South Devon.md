---
id: bioregional-learning-centre-south-devon
type: organization
category: Bioregional Organizer
website: https://bioregion.org.uk/
description: >
  The Bioregional Learning Centre (BLC) in South Devon works at the intersection of geosystems, human systems, and ecosystems to build long-term climate resilience and civic capacity. Its work is structured around four key pillars– developing place-based funding ecosystems; enabling citizen-led data collection and analysis to track vitality and adaptive capacity; supporting community groups with evidence for effective representation in governance; and fostering systems thinking through education and cultural engagement.
place: River Dart, South Devon, UK
location:
  - 50.4
  - -3.6
bioregional_context: >
  The region is defined by five rivers, with the River Tamar in the west (serving as the historic 7th century Cornwall-Devon boundary) and River Tean in the east. All rivers rise from Dartmoor in the north, flowing to the English Channel in the south. They recognize potential connections to a wider "Channel bioregion," noting stronger commonalities with French coastal communities than northern neighbors. The landscape is characterized by multiple river valleys that shape both the physical environment and human settlement patterns.
activities:
  - Story of Place
  - Devon Doughnut Project
  - Voices of the Dart
  - Dartington Charter & Dance
  - Dancing in Salt Marshes
  - Climate Adaptation Learning Journey
patterns:
  - Storying_Place
  - Doughnut_Assessment
  - Watershed_Repair
  - Citizen_or_Community_Science
  - Rights_of_Nature
  - Agreements_and_Legal_Instruments
  - Art_and_Storytelling
  - Immersive_Journeys
  - Learning_Programs
links:
  - https://youtu.be/m47HX3U2Auo
  - https://devondoughnut.org/
status: ✅ Case Study Completed
---
## Background
The Bioregional Learning Centre (BLC) in South Devon operates in a region defined by five rivers flowing from Dartmoor in the north to the English Channel in the south. The River Tamar in the west has served as the historic boundary between Cornwall and Devon since the 7th century, while the River Teign marks the eastern boundary. 
### Origins & Network
The Bioregional Learning Centre prioritizes relationships in how they describe and work with bioregions—focusing on the ability to build relationships, create connective tissue, and understand natural boundaries. They work at the intersection of geosystems, human systems, and ecosystems, understanding how living systems are changing, and how to adapt.
### Philosophy & Approach
The organization has identified four foundational pillars necessary to sustain their work long-term:

1. **Finance:** Developing place-based funding ecosystems for bioregional work.
2. **Data and Metrics:** Enabling citizen-led data collection, use, access, sharing, and interrogation. .
3. **Governance:** Supporting community groups with solid information and evidence for effective representation. 
4. **Arts and Culture:** Using creative engagement to connect communities with place and ecological issues they cannot directly experience.

Together, these pillars form resilient infrastructure: data informs governance, which strengthens community agency, and attracts contextually appropriate funding.

## Activities
### Story of Place
#Storying_Place 
To understand the boundaries and character of their bioregion, the BLC undertook a Story of Place process, creating a layered analysis starting from geology, examining landscape and land use, rainfall patterns and soil types, but also human social history and political history. This process sought to understand how human culture has been shaped by the natural characteristics of the region.
### Devon Doughnut Project
#Doughnut_Assessment
In 2020, as the world grappled with the global pandemic, the BLC recognized an opportunity to reimagine their bioregion's future through Kate Raworth's Doughnut Economics model. The BLC convene an action design collective, which grew in a year from about [seven people to 170](https://youtu.be/m47HX3U2Auo).

For each domain of the doughnut economics framework, they gathered experts working on the ground in different sectors: coastal marine health, livelihood and work, political voice, and others. Participants identified leverage points in each domain, as well as pathways to action–  one particular scenario in each domain that has the power to drive a significant shift. The collective also developed a framework using twinned indicators to create pathways for both citizens and policy makers working side by side. 

The process produced the [Devon Doughnut](https://devondoughnut.org/)—an interactive website capturing the current state of affairs in the region, proposing indicators and ways to track them, plus suggested actions to regenerate communities and ecosystems.
### Voices of the Dart
#Watershed_Repair #Citizen_or_Community_Science
A community-based river stewardship program addressing the projected [39 megalitre daily flow deficit](https://youtu.be/m47HX3U2Auo) of the River Dart by 2050. The initiative uses a three-pronged approach: educational workshops across multiple riverside communities, citizen science data collection in partnership with Westcountry Rivers Trust, and artistic engagement through clay work and storytelling sessions—bringing together scientific data with local knowledge and cultural connection. The project has produced tangible outcomes including a Water Data Resource Pack, targeted reduction in per-person water usage, and a growing network of citizen scientists monitoring water quality along the river.
### Dartington Charter & Dance
#Rights_of_Nature #Agreements_and_Legal_Instruments
The UK's first River Charter was established at Dartington in 2019, which recognizes the river's intrinsic rights alongside its role in supporting biodiversity and community wellbeing. The Charter has since been integrated into Dartington's Neighbourhood Plan and local religious pilgrimage routes.
### Dancing in Salt Marshes
#Watershed_Repair #Art_and_Storytelling
The program pairs salt-marsh restoration and water conservation with cultural engagement—including work toward river rights charters—so ecology and culture move together rather than as separate “environmental” and “arts” tracks.

Because the marshes are too fragile for heavy visitation, the BLC commissioned a film: two dancers from local communities perform in costume on the marsh itself, giving people a visceral connection to a place many will never walk on.

### Climate Adaptation Learning Journey
#Watershed_Repair #Immersive_Journeys
Over [five days](https://youtu.be/m47HX3U2Auo), participants move through the bioregion—farms, coasts hit by flooding, river communities facing high water, sites where people are repairing roads themselves—linking water quantity and quality to everyday decisions. The aim is twofold: strengthen communities as **first responders** to local climate risk, and work with elected councillors so adaptation strategies are co-produced rather than imposed from outside.
## Vision and Legacy
The BLC has been doing extensive projects, particularly on rivers, engaging local people in thinking about drought, water conservation, salt marsh restoration, and river charters. Increasingly, they recognize the need to put a platform or pillars underneath their work to sustain it long-term—the four pillars of finance, data and metrics, governance, and arts and culture. This approach has produced tangible outcomes—from river charter co-development and Devon Doughnut economic frameworks to regional ecosystem interventions and innovative arts-based engagement connecting communities with place.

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
