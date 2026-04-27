---
id: nila-vena-organizing-team
type: organization
category: Bioregional Organizer
website:
description: >
  A tribal-led initiative focused on protecting the Nila Vena (Lake Iliamna) region through Indigenous land trusts, cultural revitalization, and economic regeneration in partnership with health and conservation institutions.
place: Lake Iliamna, Alaska, USA
location:
  - 59.5
  - -154.9
bioregional_context: >
  The Lake Iliamna region in Alaska is home to Yup'ik, Dena'ina, and Alutiiq peoples and some of the world's last wild sockeye salmon runs. The area is ecologically vital and under threat from industrial mining claims, despite being surrounded by national parks and protected ecosystems.
activities:
  - Nila Vena Sustainability Forum
  - Nila Indigenous Land Trust Strategy
patterns:
  - Governance_Bodies
  - Traditional_Ecological_Knowledge
  - Collective_Ownership_Models
  - Commons_Governance_Protocols
  - Agreements_and_Legal_Instruments
links:
  - https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject
  - https://docs.google.com/presentation/d/1VXzDAQLXPgoaNgo0Nzb0RlUfpjPUWOql69qagKkHKF0/edit?usp=sharing
status: ✅ Case Study Completed
---
## Background
"I belong to this place called Igyagig in Yupik, which means 'where Lake Iliamna is swallowed by the Queijek river,' which then flows into Bristol Bay, Alaska."

For millennia, Yup’ik, Dena’ina, and related communities have lived with **Nila Vena** (Lake Iliamna)—**Nila** in Dena’ina, **nunbukbuk** in Yup’ik. Six federally recognized tribes—Newhalen, Iliamna, New Halen, Pedro Bay, Kokhanok, and Igyagig—maintain that relationship today.

America’s [seventh-largest lake](https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject) by area, it runs [about 90 miles](https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject) end to end and anchors a [global sockeye stronghold](https://www.youtube.com/watch?v=YPJ2Thbgbdc&ab_channel=TheBioFiProject). Tributaries sustain multiple distinct sockeye lineages, major bird migrations, and the planet’s last freshwater seals; the system also draws anglers and conservation scrutiny. For many villages, the lake is **the** drinking-water source.

Since **ANCSA (1971)**, leaders describe a persistent squeeze: title and authority splintered; village life tied more tightly to fixed parcels while corporations hold large blocks. Tribes remain federally recognized yet exercise limited control over lands and waters relative to state-chartered Native corporations. They sit between **~8 million acres** of national park (Lake Clark, Katmai) and intense mineral interest—including what would be North America’s largest open pit—plus scattered claims staked after ANCSA.

The organising imperative is dual: defend a globally significant salmon nursery and rebuild Indigenous authority over fragmented estates.

### Origins and Network

The Igyagig-scale team links the **Native Corporation**, **tribal councils** and stewardship offices, **Alaska Venture Fund** (sponsor of the Nila Vena Sustainability Forum), a **health consortium**, and **Bristol Bay Heritage Land Trust**—actors already accustomed to joint, multi-million-dollar federal packages. The shift now is toward an **Indigenous land trust** pathway that re-centers stewardship in tribal hands.

## Activities
### Nila Vena Sustainability Forum
#Governance_Bodies #Traditional_Ecological_Knowledge

For roughly three years, representatives of all six tribes have met through the **Nila Vena Sustainability Forum**, using a council format akin to their regional **health board**—one appointed delegate per tribe. That familiar structure has supported dialogue on cultural revitalisation, clean energy, and regenerative economy.

### Nila Indigenous Land Trust Strategy
#Collective_Ownership_Models #Commons_Governance_Protocols #Agreements_and_Legal_Instruments

The aim is a **Native-led land trust** that can travel as a model—returning land and authority to tribal stewardship. Elements include:
- **USD 6–9 million** for conservation easements on **Kvichak Corporate** lands—blocking incompatible development and speculative lodge buyouts.
- **USD 10 million** via the **Kuicaak Fund** to reassemble **fractionated** ANCSA allotments that fragment control.
- **USD 2 million** already raised to secure a **wildlife corridor** between Lake Clark and Katmai.

If the corporation advances conservation on upper **Caskan** and **Queac** reaches while tribes aggregate allotments, parties could later negotiate trust terms that centre community stewardship.

## Vision and Legacy

Organisers draw on **92+ combined years** of board service across partner bodies. The land trust is framed as repair for ANCSA’s fractures: stronger Native authority over land and water, salmon systems protected, and culture sustained.

The theory of change is familiar governance plus strategic acquisitions and easements—parcel by parcel, table by table—toward durable tribal control in a landscape occupied for more than **8,000 years**.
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
