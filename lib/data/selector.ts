/**
 * Relative suitability of each polymer family for a requirement, 0 (poor) to 3
 * (excellent). Engineering judgement for first-pass guidance only — specific
 * grades can shift these considerably.
 */
export const requirements = [
  { id: "stiffness", label: "High stiffness & strength" },
  { id: "heat", label: "Heat resistance" },
  { id: "impact", label: "Impact toughness" },
  { id: "flame", label: "Flame retardancy" },
  { id: "finish", label: "Gloss & surface finish" },
  { id: "chemical", label: "Chemical resistance" },
  { id: "cost", label: "Low weight & cost" },
  { id: "dimensional", label: "Dimensional stability" },
  { id: "electrical", label: "Electrical insulation" },
  { id: "outdoor", label: "Outdoor / UV exposure" },
] as const

export type RequirementId = (typeof requirements)[number]["id"]

export const suitability: Record<string, Record<RequirementId, number>> = {
  "pp-compounds": { stiffness: 1, heat: 1, impact: 2, flame: 1, finish: 1, chemical: 3, cost: 3, dimensional: 1, electrical: 2, outdoor: 2 },
  "glass-filled-polypropylene": { stiffness: 3, heat: 2, impact: 1, flame: 1, finish: 0, chemical: 3, cost: 2, dimensional: 2, electrical: 1, outdoor: 2 },
  "abs-compounds": { stiffness: 1, heat: 1, impact: 2, flame: 2, finish: 3, chemical: 1, cost: 2, dimensional: 2, electrical: 1, outdoor: 0 },
  "nylon-pa6-pa66": { stiffness: 3, heat: 3, impact: 2, flame: 2, finish: 1, chemical: 2, cost: 1, dimensional: 1, electrical: 2, outdoor: 1 },
  pbt: { stiffness: 2, heat: 2, impact: 1, flame: 3, finish: 2, chemical: 2, cost: 1, dimensional: 3, electrical: 3, outdoor: 1 },
  "pc-abs": { stiffness: 1, heat: 2, impact: 3, flame: 3, finish: 3, chemical: 1, cost: 1, dimensional: 3, electrical: 2, outdoor: 1 },
}
