// Only these public, read-only guides are served. Never copy local tooling.
export const skillIndexPath = "/.well-known/agent-skills/index.json";
export const publicSkills = [
  {
    name: "st-tailor-visit",
    description: "Find S.T Tailor showroom directions, fittings, prices and Client Care information in English or Vietnamese."
  },
  {
    name: "st-tailor-photos",
    description: "Find S.T Tailor garments and details in the bilingual photograph index and open the relevant Gallery image and garment or project page."
  },
  {
    name: "st-tailor-care",
    description: "Find bilingual guidance on an existing S.T Tailor order, from changing a fitting to checking a delivery or arranging a repair."
  },
  {
    name: "st-tailor-cloth",
    description: "Compare Vietnamese mulberry silk and European suiting at S.T Tailor, trace a swatch reference and check what is known about an individual cloth."
  }
].map(skill => ({ ...skill, type: "skill-md", url: `/.well-known/agent-skills/${skill.name}/SKILL.md` }));

// The profile identifies the task-specific guides in the resource catalogue.
// The Markdown alternates for ordinary website pages retain their base type.
export const skillMediaType = 'text/markdown; profile="urn:air:agent-skills"';
export const skillFiles = [
  [skillIndexPath, "application/json"],
  ...publicSkills.map(({ url }) => [url, skillMediaType])
];
