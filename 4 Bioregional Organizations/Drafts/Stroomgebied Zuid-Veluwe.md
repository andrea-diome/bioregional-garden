---
id: stroomgebied-zuid-veluwe
type: organization
category: Bioregional Organizer
website: 
description: >
  A collaborative network of stakeholders working to restore the relationship between people and place in the South Veluwe watershed through community gardens, regenerative agriculture, and cultural celebration that brings together diverse communities.
place: South Veluwe, Netherlands
location:
  - 52.0
  - 5.7
bioregional_context: >
  The Zuid-Veluwe bioregion features wooded hills and fertile valleys shaped by glacial activity. Water flows are polluted and diverted, land is exhausted, and social connections are fragmenting, requiring restoration of both ecological health and community relationships.
activities:
  - Community Garden Initiative
  - Community Integration Through Food
  - Regenerative Agriculture
  - Network Building
patterns:
  - Food_Systems
  - Network_Building_and_Weaving
  - Ecosystem_Management_and_Regeneration
  - Community_Services
network-affiliation:
  - "[[Bioregional Weaving Labs]]"
links:
  - https://youtu.be/sfw0zFjI8DY
status: 🤖 AI Written
---

## Background

The South Veluwe watershed speaks through its rivers: "When the water is doing well, all life is doing well." This landscape, formed millennia ago when ice retreated, created fertile moraines that have supported human settlement and agriculture for thousands of years. 

Yet this relationship has been damaged. [Water flows are polluted and diverted, the land is exhausted, and social connections are fragmenting](https://youtu.be/sfw0zFjI8DY). The watershed remembers a time when its water was clean and drinkable, when people brought grain from regions around Turkey and Iran thousands of years ago to make bread and beer. As one organizer reflects, "I was born here millennia ago and have remained here. I am here in the forested hills and in the fertile valleys. Sometimes I wonder what our future will be."


In response, a collaborative network of stakeholders has emerged, united by a shared vision of regional stewardship. Their approach emphasizes community building and cross-sector collaboration between farmers, food producers, and community organizations—all working to remember and restore the relationship between people and place.

## Activities

### Community Garden Initiative
#Food_Systems
#Community_Services

The ONM Garden has been building community for [25 years](https://youtu.be/sfw0zFjI8DY) in the garden with harvesters and visitors, but also through their network of agro-ecological producers in the region, and since a year also with the South Veluwe watershed. This historic garden, surrounded by nature and old cultures, serves as a hub for agro-ecological production and social inclusion. As one team member reflects, "It feels like an honor to be allowed to be a guardian of this place and all the life here."

The garden's team now consists only of women. They supply vegetables and herbs to Michelin-starred restaurants, while also maintaining a solidarity compensation system so that vegetables can be available to everyone, regardless of their ability to pay. This sliding-scale approach ensures that good food reaches both those who can pay premium prices and those who cannot.

In the watershed, they bring all kinds of people together: farmers, gardeners, brewers, restaurants, newcomers, people who love nature, and craftsmen. Together they strengthen the care for the flowing streams, the land, the forest, and all life here, so that in the future the area can remain for them.

### Community Integration Through Food
#Food_Systems
#Network_Building_and_Weaving

Dinner on the Dijk brings [1,000 people together](https://youtu.be/sfw0zFjI8DY) because food connects people. People from different cultures eat together and connect and meet each other. As one organizer reflects, "It's such a beautiful initiative. We immediately saw that in this way we could connect many people to each other, but also connect people with different backgrounds with the residents here. Food inspires and connects. What's a more beautiful way to do that here on the Wageningse Dijk?"

This large-scale community integration initiative centers around shared meals on the Wageningse Dijk. The project brings together people from diverse backgrounds, including local residents and newcomers. Apart from residents from Wageningen being present at dinner, newcomers are also welcome. In their kitchen, women with migration backgrounds work, especially preparing food for so many people on that day, using regional products. So in all aspects it connects people, but also food from the watershed.

The project successfully combines cultural integration, food promotion, and community building—showing that when people share a meal together, using ingredients from the watershed, they remember their connections to each other and to place.

### Regenerative Agriculture
#Ecosystem_Restoration
#Food_Systems

One farmer speaks to the transformation: "I have had a very strong bond with this place since childhood, especially with the soil. It has resulted in me literally stopping the use of antibiotics from one day to the next, and from that moment I started observing."

This farmer-led initiative focuses on soil health restoration and sustainable dairy farming. The project demonstrates how traditional farming can be transformed through observation-based management and elimination of chemical inputs. They started feeding cows completely differently, which results in better manure, which gets the soil going. As the farmer explains, "It can take years, but when the soil biology really starts working for you, everything becomes easier. That's why we can now support [eight families with these more than 90 cows](https://youtu.be/sfw0zFjI8DY)."

Implementation involves careful observation of cattle behavior, adjusted feeding practices, and soil biology restoration. The program has achieved remarkable results: enabling eight families to sustain themselves from a herd of 90 cows while improving soil health.

The farmer reflects on what they do now: "I help other farmers reach that other side with the lessons I've learned. The key word is observation and understanding that we as humans are part of this nature." This peer-to-peer knowledge transfer system, where successful farmers mentor others in transition, is a key innovative element. It shows how regenerative practices can spread when farmers learn from each other, sharing both technical knowledge and the deeper understanding that humans are part of nature, not separate from it.

### Network Building
#Network_Building_and_Weaving

As one organizer puts it, "There are so many beautiful organizations here in the watershed, and let's all just join hands and create beautiful things."

The bioregion operates through a collaborative network that brings together farmers, food producers, restaurants, brewers, gardeners, newcomers, naturalists, and craftsmen. They work together to strengthen the care for the flowing streams, the land, the forest, and all life in the watershed.

Through initiatives like the Bioregional Weaving Labs, they're creating spaces where this network can deepen connections, share knowledge, and coordinate action. The approach emphasizes community building and cross-sector collaboration—recognizing that restoring the watershed requires both ecological restoration and social regeneration.

## Vision and Legacy

The watershed calls to those who listen: "Do you also remember our connections? Let's take care of all life in our place together again. Let it take deeper root, but begin. I am the South Veluwe watershed. I was born here and here I want to stay."

Through the ONM Garden, Dinner on the Dijk, regenerative agriculture projects, and the network of relationships they're weaving, people in the South Veluwe watershed are remembering their connections—to the water, to the land, to each other, and to the long history of human settlement in this fertile landscape.

They're showing that when people care for water, land, and life in the watershed—when farmers observe and adapt, when communities break bread together, when gardens serve both fine restaurants and those with small wallets—they can restore both ecological health and social relationships. In a landscape formed by glaciers millennia ago, where people have lived for thousands of years, they're creating a future where the watershed can remain, and where all life in it can flourish together.

## Sources

```dataviewjs
const folderQuery = '"4 🍎 Fruits/Bioregional Observatory/2 Bioregional Sources"';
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

