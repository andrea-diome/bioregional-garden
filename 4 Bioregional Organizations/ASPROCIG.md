---
id: asprocig
type: organization
category: Bioregional Organizer
website: https://linktr.ee/ASPROCIG?fbclid=PAZXh0bgNhZW0CMTEAAab7C_P_FeCgfCRFcWTrdLY8OGdjpmYTFis0C4p2hVHrRhedtXm8qs6mJ8M_aem_2xieuLAaqgjdUwowFaOvFw
description: >
  This community-based organization has operated for over 32 years. The organization explicitly rejects conventional development models in favor of an aesthetics-first approach that prioritizes beauty and harmonious living. Their framework emphasizes collective knowledge construction and views humans as indivisible parts of nature rather than owners of it. They take comprehensive approach to empower younger generations through innovative governance and financial structures.
place: Bajo Sinú, Córdoba, Colombia
location:
  - 8.5
  - -75.8
bioregional_context: >
  Located in the Caribbean region of Colombia, inland from the coast in Córdoba. Centered around the Sinú River basin, which defines the ecological and cultural boundaries of the region. The area represents a rich ecological zone with diverse landscapes and traditional agricultural areas.
activities:
  - ABIF Network Development Program
  - Productive Ecological Landscapes
  - Urban-Rural Connection Initiative
patterns:
  - Network_Weaving
  - Peer_Learning
  - Regenerative_Agriculture
  - Value_Chain_Development
  - Community_Food_Access
  - Learning_Programs
links:
  - https://youtu.be/R0G68ROe3U8
status: ✅ Case Study Completed
---
## Background
The Bajo Sinú lies in Colombia’s Caribbean interior (Córdoba), where the Sinú River and its wetlands structure both ecology and livelihoods. Wetlands, floodplains, and traditional farming and fishing economies have faced mounting pressure from industrial agriculture, overfishing, and extractive models—eroding incomes, fraying social fabric, and weakening people’s everyday connection to the territory they depend on.

### Origins and Network
Over thirty years ago, a group of Afro-descendant families and fishermen in the wetlands of the Sinú River saw their lands and waters under threat. Together, they formed ASPROCIG. This grassroots community organization is administered and directed entirely by its members. Currently, the organization [encompasses 600 families](https://youtu.be/R0G68ROe3U8) organized into 18 socioeconomic nuclei across the Bajo Sinú region. The program tracks [30 specific benefits](https://youtu.be/R0G68ROe3U8) including lower CO2 footprints, reduced violence, increased income, and other social and environmental indicators. 
### Philosophy
"We don't start from production as a structural element or consumption," explains a member. "We start from aesthetics as the structural element of development."

For ASPROCIG, each family lives in and creates a beautiful space. It is a space of coexistence, of co-evolution, of the savior of life, to live wholly—a sharp contrast with other models. That living space is closer to a work of art than to a narrowly conceived agro-diverse production unit.

For them, "knowledge is a collective construction beyond human. This means that it's in function of everyone else, and we only go forward in knowledge as we get together." And not only with people: "we recognize others—the other lives, the trees, the life of the plants in general, the life of the animals—also the ones that live with us and also the ones that live in wild areas."

That stance implies a basic ethical shift: "we're not owners of nature, we are indivisible part of it."

## Activities
### ABIF Network Development Program
#Network_Weaving #Peer_Learning
ABIFs are family-based ecological units where each household commits to creating a beautiful, biodiverse living space that integrates cultural and ecological practices. These socio-ecological systems form the building blocks of what ASPROCIG calls a "socioeconomical territory"—their proposal for how life should be organized.

The network grows organically through a mentor-based pattern following the Fibonacci sequence. When a family member approaches a friend or neighbor who is already part of ASPROCIG, they learn about the benefits of joining. Established ABIFs provide face-to-face support to help new families set up their systems, ensuring that knowledge is continuously shared and that new families receive dedicated guidance.
### Productive Ecological Landscapes
#Regenerative_Agriculture
With mentorship from established members and the broader community, each new family designs a productive landscape that meets their food and income needs while regenerating local ecosystems. These spaces integrate agroecology, fishing, and cultural identity into cohesive socio-ecological systems.

Participating households receive multiple forms of support: technical assistance, access to established commercialization networks, guidance in developing auto-sustainable livelihoods, and patient capital when financial support is needed.
### Urban-Rural Connection Initiative
#Value_Chain_Development #Community_Food_Access #Learning_Programs
The Urban-Rural Connection Initiative creates bridges between urban and rural areas by establishing agroecological stores in urban neighborhoods, particularly in economically disadvantaged areas. Products from ABIF units are marketed directly to urban consumers with prices kept accessible, ensuring that quality organic food reaches communities that might otherwise lack access.

Consumers participate in educational programs on traditional food preparation, reinforcing culinary heritage, nutritional awareness, and sustainable consumption habits. This helps maintain traditional food knowledge while building urban-rural connections. 

## Vision and Legacy
ASPROCIG's 32-year journey represents more than shifting food system practices—it is a comprehensive redefinition of what development means, prioritizing aesthetics, territorial governance, collective knowledge construction, and recognition of humans as indivisible parts of nature. Through 600 families across 18 nuclei, they continue to build a model that challenges extractive economics while demonstrating alternatives grounded in beauty, respect, and harmonious coexistence.

The organization engages with institutions and governments to advocate for narrative shifts and long-term systemic change in policies affecting land and food sovereignty. They understand their work as demonstrating a development methodology that can inspire similar approaches in other bioregional contexts.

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
