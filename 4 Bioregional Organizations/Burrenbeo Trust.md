---
id: burrenbeo-trust
type: organization
category: Bioregional Organizer
website: https://burrenbeo.com/
description: >
  The Burren Programme supports sustainable farming in western Ireland through its "pocket, head, and heart" approach– creating viable economic incentives for farmers ("pocket"), offering technical guidance and knowledge-sharing ("head"), and fostering trust and emotional connection with local communities ("heart").
place: The Burren, Ireland
location: [53.1, -9.1]
bioregional_context: >
  Located in the west of Ireland along the Atlantic coast, the Burren is characterized by its unique limestone landscape. The region contains approximately 70% of Ireland's native flora, including a remarkable mix of Arctic, Alpine, and Mediterranean plants. This biodiverse landscape has been continuously farmed for approximately 6,000 years, creating a delicate balance between human activity and natural systems.
activities:
  - Results-Based Farming Program
  - Farm Infrastructure Support Initiative
  - New Revenue Development
  - Burren Peer-to-Peer Learning Network
  - Farming Hub
  - Burren Public Engagement Program
patterns:
  - Regenerative_Agriculture
  - Results_Based_Mecanisms
  - Ecological_Monitoring
  - Grants_Programs
  - Farmer_Support
  - Value_Chain_Development
  - Visitor_Experiences
  - Network_Weaving
  - Peer_Learning
  - Cultural_Hub_or_Learning_Center
  - Learning_Programs
  - Congressing_and_Events
network-affiliation:
links:
status: ✅ Case Study Completed
---
## Background
The Burren is a bare karstified limestone landscape in the west of Ireland, on the Atlantic coast—a rare and unique place that [contains about 70% of Ireland's native flora](https://youtu.be/k8Jevs4ZcE4). The region is remarkable for its mix of Arctic, Alpine, and Mediterranean plants growing together on these grasslands. In a country facing a declared biodiversity crisis and climate crisis, the Burren represents one of the last great landscapes that is relatively intact and highly biodiverse.

Yet this landscape is fundamentally a farmed one—people have lived and farmed using livestock here for [approximately 6,000 years](https://youtu.be/k8Jevs4ZcE4), with archaeological sites dating to that period. The Burren has always existed in a delicate balance with farming: too much farming and the flowers start to disappear due to overly intensive management, but too little farming and the Burren tends to revert to scrub and woodland, losing much of its biodiversity as well.
### Origins and Network
The mission of the Burren Programme has been to work with farmers, viewing them as a resource and mobilizing that resource to improve the ecosystem services they deliver from this landscape. This means moving from a position where farmers have just been rewarded and encouraged to produce food, to one where they produce food in a way that also produces these other increasingly rare and important services for society.
### Philosophy & Approach
The Burren Programme's approach has crystallized around three fundamental principles that are essential for mobilizing farmers as an environmental resource: the pocket, the head, and the heart.

## Activities
### Results-Based Farming Program
#Regenerative_Agriculture #Results_Based_Mecanisms #Ecological_Monitoring
The programme puts a **price on good management** through results-based payments. A rapid field assessment scores each parcel out of 10 for overall condition—biodiversity, water, soil, invasive pressure, and related indicators. [Higher scores mean higher payments](https://youtu.be/k8Jevs4ZcE4). Staff do not prescribe practices; they set targets, and farmers who meet them are rewarded.

Poor scores unlock **targeted investment**—water systems, fencing, feeding layouts—so outcomes can improve over successive seasons.

Bureaucracy was deliberately stripped back: [the annual farm plan is two pages—a map, the scores, and suggested improvements](https://youtu.be/k8Jevs4ZcE4)—plus one signature per year. That lightness helps keep farmers in the scheme and treats them as the main conservation workforce on the ground.

### Farm Infrastructure Support Initiative
#Grants_Programs #Farmer_Support
Targeted grants fund practical upgrades—stone walls, feeding systems, water management—that lift environmental scores and make day-to-day farming easier. The logic matches the results model: invest where it shifts outcomes, not where it merely ticks boxes.

### New Revenue Development
#Value_Chain_Development #Visitor_Experiences #Results_Based_Mecanisms
Farmers now earn from **work the landscape needs**: restoring drystone walls (sometimes through local enterprises built around that craft), hosting visitors who want the story from the people who farm the land, and—in Wild Atlantic Nature—paid crews (for example) controlling invasive rhododendron several days a week. Payment is tied to **ecosystem services**, not only to commodity output—linking income to stewardship and creating rural jobs around that labour.

### Burren Peer-to-Peer Learning Network
#Network_Weaving #Peer_Learning
The programme brokers **farmer-to-farmer** learning: who already farms for nature pairs with neighbours who want to transition. The premise is simple—farmers often resist outside experts but listen to peers—so the network supplies structure, trust, and follow-up rather than top-down advice.

### Farming Hub
#Cultural_Hub_or_Learning_Center 
A **local office** matters: it is where farmers get plain-language guidance, paperwork help, and small “plans for nature” when they want to act but fear doing the wrong thing. That accessibility is part of mobilising farmers and other landowners across Ireland who are willing but unsure where to start.

### Burren Public Engagement Program
#Learning_Programs #Congressing_and_Events
Each year the **winterage**—moving cattle onto the mountain—draws a public ritual around transhumance. [Crowds can reach a thousand people](https://youtu.be/k8Jevs4ZcE4) helping move stock, with national media coverage—a visible vote of confidence in farmers who produce food and steward a globally rare landscape.

## Vision and Legacy
Fifteen years of field monitoring under the results-based model show **year-on-year gains** in environmental health since 2010. For under [one million euros a year](https://youtu.be/k8Jevs4ZcE4), the programme has bent the curve on biodiversity decline. Evaluations underline a wider point: when the **relationship between people and place** works, farming can deliver for nature, for rural economies, and for social outcomes together—not as trade-offs.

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
