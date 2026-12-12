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
  }
].map(skill => ({ ...skill, type: "skill-md", url: `/.well-known/agent-skills/${skill.name}/SKILL.md` }));

export const skillFiles = [
  [skillIndexPath, "application/json"],
  ...publicSkills.map(({ url }) => [url, "text/markdown"])
];
