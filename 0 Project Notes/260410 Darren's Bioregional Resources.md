As promised, here are the links I mentioned:  
  
Live demos:  
• Salish Sea Knowledge Garden — [https://salishsee.life](https://salishsee.life/) — our live knowledge site with ~5,100 pages, wikilinks, backlinks, and an embedded chat widget where you can ask Octo questions directly  
• Interactive Roadmap — [https://bioregionalknowledgecommons.github.io/roadmap/](https://bioregionalknowledgecommons.github.io/roadmap/) — semantic roadmap visualization linked to GitHub issues  
  
GitHub repos (all under the BioregionalKnowledgeCommons org — [https://github.com/BioregionalKnowledgeCommons](https://github.com/BioregionalKnowledgeCommons)):  
• BioregionalKnowledgeCommoning ([https://github.com/BioregionalKnowledgeCommons/BioregionalKnowledgeCommoning](https://github.com/BioregionalKnowledgeCommons/BioregionalKnowledgeCommoning)) — the governance/protocol layer: pattern language, meta-protocol, ontology commoning framework, and our Front Range + Salish Sea pilot plan  
• Octo ([https://github.com/BioregionalKnowledgeCommons/Octo](https://github.com/BioregionalKnowledgeCommons/Octo)) — the AI agent and KOI backend that powers the federated knowledge graph (~2,700 entities across 4 nodes)  
• bioregional-commons-web ([https://github.com/BioregionalKnowledgeCommons/bioregional-commons-web](https://github.com/BioregionalKnowledgeCommons/bioregional-commons-web)) — the web dashboard with a 3D globe showing live federation, entity browser, and commons intake workflow  
• roadmap ([https://github.com/BioregionalKnowledgeCommons/roadmap](https://github.com/BioregionalKnowledgeCommons/roadmap)) — the roadmap site source  
  
A few things that have developed since we talked that I think you'd find interesting:  
  
Pattern language for bioregional knowledge commoning — We've formalized 8 core patterns (Thin Contract, Consent Boundary, Emergent Bridge, Holonic Nest, Situated Transfer, etc.). These are designed to travel — abstract enough to apply across bioregions, but with enough context to know where and how they're applicable. Very much aligned with the practice-to-pattern abstraction we discussed. The pattern language doc is in the foundations folder: [https://github.com/BioregionalKnowledgeCommons/BioregionalKnowledgeCommoning/blob/main/docs/foundations/pattern-language-for-bioregional-knowledge-commoning-v0.1.md](https://github.com/BioregionalKnowledgeCommons/BioregionalKnowledgeCommoning/blob/main/docs/foundations/pattern-language-for-bioregional-knowledge-commoning-v0.1.md)  
  
Ontology commoning framework — Given your work developing an ontology from your case studies, this might be directly relevant. Rather than imposing a single schema, we've built a framework for evolving shared ontologies as a governance process — preserving source ontologies while enabling cross-system legibility through explicit translation mappings. Could be a useful reference as you think about publishing your ontology.  
  
Commitment pooling + flow funding — We've built out an economic coordination layer where bioregional commitments (offers and needs) get routed to pools, scored, and settled. There's a live commitment routing visualization and we've deployed commitment vouchers on Celo with multi-participant settlement. Still experimental but it's a working proof of the economic layer.  
  
Interview/transcript processing pipeline — Following up on our conversation about oral history harvesting and AI-assisted analysis — we've built a pipeline that goes from audio recording to transcription to AI-assisted entity extraction to knowledge graph ingest, with consent-gated sharing. It addresses some of the reproducibility and hallucination issues you mentioned with your Cursor workflow. Happy to share more details on this if it's useful.  
  
A related project that might also be of interest:  
  
Spore ([https://github.com/DarrenZal/spore](https://github.com/DarrenZal/spore)) — a coordination grammar we've been developing that provides the shared primitives underneath BKC (and other projects). It's a pattern language + protocol family for plural, sovereign coordination at any scale. The core idea is that the same coordination primitives — identity, shared memory, commitment protocols, governance patterns, federation rules — compose fractally from personal workflows to bioregional networks. BKC is the primary proving ground.  
  
Standing offer: I'd love to jam on any of this — whether it's the agentic/AI-assisted research side, the tech architecture, the pattern language work, or just thinking through how your case study database and our knowledge graph could eventually talk to each other. Happy to be helpful in whatever way is most useful to you and the COP.