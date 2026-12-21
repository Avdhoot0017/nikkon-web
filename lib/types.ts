import type { LucideIcon } from "lucide-react"

/** A stock or company photo with the metadata needed to render and credit it. */
export type Photo = {
  src: string
  alt: string
  /** Attribution line for stock photos; omit for Nikkon's own photos. */
  credit?: string
}

/** One measurable property shown in a product's indicative property window. */
export type PropertyRange = {
  label: string
  /** Test method, e.g. "ISO 1133 / ASTM D1238". */
  standard: string
  unit: string
  /** Lower and upper bound of the typical window across the family's grades. */
  min: number
  max: number
  /** Upper bound of the scale used for the visual bar. */
  scaleMax: number
}

/** A grade family within a product line (e.g. "Glass fibre reinforced 10–40 %"). */
export type GradeFamily = {
  name: string
  /** Short descriptor such as "GF 10–40 %" or "FR V-0". */
  tag: string
  description: string
  typicalUses: string[]
}

export type ProcessingGuideline = {
  label: string
  value: string
}

export type Product = {
  slug: string
  /** Short name used in navigation and cards, e.g. "PP Compounds". */
  name: string
  /** Full chemical name, e.g. "Polypropylene". */
  chemicalName: string
  /** Abbreviation chip, e.g. "PP". */
  code: string
  tagline: string
  summary: string
  /** Long-form intro paragraphs for the product page. */
  overview: string[]
  keyBenefits: { title: string; description: string }[]
  gradeFamilies: GradeFamily[]
  properties: PropertyRange[]
  processing: ProcessingGuideline[]
  /** Industry slugs this product is used in. */
  industries: string[]
  applications: string[]
  /** Processes served: injection moulding, extrusion, blow moulding. */
  processes: string[]
  image: Photo
  /** Real Nikkon application infographic from the current site, if any. */
  infographic?: Photo
  faqs: { question: string; answer: string }[]
}

export type Industry = {
  slug: string
  name: string
  icon: LucideIcon
  tagline: string
  summary: string
  overview: string[]
  challenges: { title: string; description: string }[]
  applications: { area: string; parts: string[] }[]
  /** Product slugs recommended for this industry. */
  products: string[]
  image: Photo
}

export type LabInstrument = {
  name: string
  measures: string
  standard: string
  image: string
}

export type NavItem = {
  title: string
  href: string
  description?: string
}
