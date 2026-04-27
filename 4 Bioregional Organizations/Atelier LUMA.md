---
id: atelier-luma
type: organization
category: Bioregional Organizer
website: https://www.luma.org/en/arles/atelierluma.html
description: |
  Atelier LUMA operates as a biodesign lab in the Camargue region of southern France, connecting human and non-human elements through design interventions. The organization transforms undervalued local resources into valuable materials and products while maintaining a multidisciplinary team of approximately 20 people.
place: The Camargue, France
location:
  - 43.7
  - 4.6
bioregional_context: |
  Located 45 kilometers from the Mediterranean Sea in southern France, the region sits between the sea and Camargue National Park. The area is characterized by its former industrial heritage, operating from a converted railway station that once housed industry.
activities:
  - Resource Transformation and Material Development
  - Sustainable Building Demonstration
  - Biofabric Places Network
patterns:
  - Materials_Transformation
  - Clothing_and_Product_Manufacturing
  - Construction_and_Infrastructure
  - Demonstrator_Site
  - Network_Weaving
  - Peer_Learning
  - Value_Chain_Development
network-affiliation:
links:
  - https://www.luma.org/en/arles/atelierluma.html
status: ✅ Case Study Completed
---
## Background
The Camargue region of southern France stretches between the Mediterranean Sea and Camargue National Park, a landscape shaped by both natural processes and industrial heritage. Atelier LUMA operates from a converted railway station in Arles, part of the Luma Arles cultural institute.
### Origins and Network
Atelier LUMA functions as a biodesign lab where "bio" encompasses both human and non-human elements and how they live together. Their core principle guides their approach: materials are heavy and should stay local, while ideas and people are light and should be global. The organization emerged from Jan Boelen's work developing biolabs across Europe, including one in Ljubljana inspired by projects like the Santian Eco City Lab. 

Atelier LUMA discovers undervalued resources in a region—heritage, science and technology, crafts, existing needs—and connect them through design processes. The organization maintains a multidisciplinary team of [approximately 20 people](https://youtu.be/k8Jevs4ZcE4)—designers, biologists, engineers, and lab technicians—enabling work across disciplines from material research and development to prototyping and knowledge transmission.
## Activities
### Resource Transformation and Material Development
#Materials_Transformation #Clothing_and_Product_Manufacturing #Value_Chain_Development
A central focus involves identifying and transforming undervalued resources into valuable products and materials. They work with Mérinos d'Arles sheep wool, exploring natural dyeing techniques and new applications that can reactivate industries and reconnect value chains while avoiding plastics. The organization examines how seeds can be made with rice—common in the Camargue—and explores the leftovers of olive pressing, extruding and mixing them with minerals to create chairs. They investigate salt—one of the most abundant materials in the world—exploring crystallization processes that only use wind and sun to produce wall applications in buildings, valuable for energy-efficient construction. Beyond material development, they create software and documentation for these age-old materials, showing how they can be used in different ways and shared with design communities.
### Sustainable Building Demonstration
#Construction_and_Infrastructure #Demonstrator_Site
One of their most significant projects is the comprehensive renovation of a [2,000-square-meter industrial building](https://youtu.be/k8Jevs4ZcE4) on the Luma Arles site. Completed over three years in collaboration with two architectural teams, the project demonstrates sustainable construction principles. They developed [20 materials from the region](https://youtu.be/k8Jevs4ZcE4) within a 70-kilometer radius, using the building site itself as a key source. The building is connected by the materials with the landscape, but it's also an ecosystem in itself—collecting gray, green, and yellow water to irrigate gardens, with water filtered by algae used in their research programs.
### Biofabric Places Network
#Network_Weaving #Peer_Learning #Construction_and_Infrastructure
The Biofabric Places Network is a collaborative system of material production hubs. The network enables different bioregions to learn from each other—materials "cooked" in similar ways but adapted to local contexts, from Middle Eastern deserts to European cities. Each time, they work together with industries, universities, and build local networks with cities and various partners to find cooperatives that can continue building and producing these materials locally. They're mainly focused on building materials, examining how waste streams in cities and larger regions can contribute to a healthier building industry.

## Vision and Legacy
All this methodology is written down in their book, *Atelier Luma: Bioregional Design Practices*. This publication shares their approach to finding, connecting, implementing, and transmitting bioregional design knowledge with broader communities, demonstrating how locally-driven material innovations can scale while respecting bioregional specificity—enabling knowledge to flow globally while materials remain rooted in place.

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
