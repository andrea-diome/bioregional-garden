---
id: kogayon-association
type: organization
category: Bioregional Organizer
website: http://www.kogayon.ro/ro/
description: |
  Oltenia de sub Munte is a collective of people working to preserve heritage, living traditions, and authentic ways of life in the mountainous region of Oltenia, Romania. Through guided tours, silk weaving workshops, traditional agriculture, and community-based tourism, they bring traditions into daily life rather than transforming them into museums.
place: Olănești, Vâlcea County, Oltenia, Romania
location:
  - 45.1
  - 24.4
bioregional_context: |
  Oltenia de sub Munte (Oltenia under the Mountain) encompasses the mountainous region of southern Romania, an area described as "a place loved by God" with diverse relief forms, rich nature, artists, and craftsmen. This region maintains living traditions that are still part of daily life—people raising animals with passion, taking them to pasture, making hay, and working with wild nature.
activities:
  - Guided Tours
  - Heritage Preservation
  - Traditional Horse Experiences
  - Silk Weaving Workshop
patterns:
  - Learning_Programs
  - Visitor_Experiences
  - Traditional_Ecological_Knowledge
  - Art_and_Storytelling
  - Immersive_Journeys
  - More_Than_Human_Knowledge
  - Clothing_and_Product_Manufacturing
  - Construction_and_Infrastructure
links:
  - https://youtu.be/i6QhjPB8des
status: ✅ Case Study Completed
---

## Background

In Romania’s Oltenian mountains, **Oltenia de sub Munte** (“Oltenia under the Mountain”) is described by locals as a landscape that feels “loved by God”—folded relief, mixed forest and pasture, and everyday lifeways that still feel traditional: herding, seasonal haymaking, and work with more-than-human neighbours.

Villages carry strong built heritage and craft knowledge tied to national history. Residents and visitors alike seek deeper understanding of where they live or travel; the open question is how to protect what remains, showcase architecture and story, and pass skills to the next generation without freezing culture in amber.

### Origins and Network

The network formed as guides, farmers, craftspeople, hospitality hosts, historians, and neighbours pooled efforts to welcome outsiders without turning the mountains into a stage set. Participants include **Kogayon Association**–led tours, women’s silk-weaving cooperatives, households that still process milk and fruit on the agricultural calendar, and partners who document buildings and oral history—each contributing a different thread to a shared territorial story.
## Activities
### Guided Tours
#Visitor_Experiences #Immersive_Journeys #Traditional_Ecological_Knowledge

Tours respond to a simple demand: visitors and locals want to know the story of the land. Guides frame history as orientation—where communities come from shapes where they can go.

The format is participatory: guests walk with neighbours who move cattle on foot to high pasture, share meals such as **balmoș** on the slope, join mushroom forays, and help with hay in July or plum harvest in September—rhythms of work rather than packaged spectacle.

### Heritage Preservation
#Construction_and_Infrastructure #Art_and_Storytelling

Heritage work prioritises buildings and landscapes that can still speak clearly to history—not every structure can be saved, but exceptional ones can be repaired, reused, and interpreted. Wood and stone return to use in living architecture where possible; hayfields are managed without chemicals; hand tools from shepherd culture stay in circulation so skills stay practical, not museum-bound.

### Traditional Horse Experiences
#Visitor_Experiences #Immersive_Journeys #More_Than_Human_Knowledge

Horses are integrated as working partners: feeding, handling, light riding. The pitch is not stunt tourism but invitation into daily mountain life—pastoral rhythms and long cohabitation between people and livestock.

### Silk Weaving Workshop
#Clothing_and_Product_Manufacturing

The silk line runs from raising silkworms through reeling thread to weaving on manual looms—methods handed down mother to daughter. A cluster of women from the commune and nearby villages now runs the workshop as a cooperative enterprise that began slowly but is beginning to yield steadier returns.

## Vision and Legacy

The collective still bets on living culture over museification—heritage as practice, not display. Looking ahead, one organiser sketches a decade horizon: more visitors, guesthouses, and local gastronomy hubs—“an area full of tourists,” with the valley developing in step, **“and clearly we all benefit.”** The hope is that growth feeds household economies—food from neighbours’ kitchens first—so authenticity pays those who maintain it.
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
