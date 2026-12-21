import {
  Boxes,
  ClipboardCheck,
  Cog,
  FlaskConical,
  Gauge,
  Layers,
  Microscope,
  Package,
  Palette,
  ScanSearch,
  Scale,
  ShieldCheck,
  Snowflake,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import type { LabInstrument } from "@/lib/types"

/**
 * Headline figures. "Customers" and "team experience" come from the client's
 * current site and brochure — confirm both before launch.
 */
export const stats = [
  { value: 100, suffix: "+", label: "Customers served", note: "across auto, electrical & appliance" },
  { value: 20, suffix: "+", label: "Years of team expertise", note: "in polymer compounding" },
  { value: 6, suffix: "", label: "Polymer families", note: "PP to PC/ABS, under one roof" },
  { value: 10, suffix: "+", label: "In-house tests", note: "on every production batch" },
] as const

export const pillars: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "One-stop compounding",
    description:
      "Polyolefins, engineering polymers, glass-filled grades and colour masterbatches from a single plant and a single point of contact.",
    icon: Layers,
  },
  {
    title: "Formulated to your part",
    description:
      "We start from your drawing, tool and end-use conditions, then tune reinforcement, impact modifiers and additives to suit.",
    icon: Wrench,
  },
  {
    title: "Colour matched in-house",
    description:
      "Spectrophotometer-controlled colour development against your master chip, held batch after batch.",
    icon: Palette,
  },
  {
    title: "Tested before it ships",
    description:
      "MFI, density, ash, mechanical and thermal checks in our own lab, with a test report for each lot.",
    icon: ShieldCheck,
  },
]

export const processSteps: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Raw material selection",
    description: "Base polymers, glass fibre, fillers, pigments and additives sourced against approved specifications.",
    icon: Boxes,
  },
  {
    title: "Incoming inspection",
    description: "Every incoming lot is checked for MFI, moisture and appearance before it is released to production.",
    icon: ScanSearch,
  },
  {
    title: "Weighing & feeding",
    description: "Gravimetric dosing to the approved formulation keeps the ratio of polymer to additives exact.",
    icon: Scale,
  },
  {
    title: "Mixing & homogenisation",
    description: "Pre-blending distributes pigments and additives evenly before the melt stage.",
    icon: Cog,
  },
  {
    title: "Twin-screw compounding",
    description: "Co-rotating twin-screw extrusion melts, disperses and reinforces under controlled temperature profiles.",
    icon: Gauge,
  },
  {
    title: "Cooling & drying",
    description: "Strands are water-cooled and dried to stabilise the compound and control residual moisture.",
    icon: Snowflake,
  },
  {
    title: "Pelletising",
    description: "Uniform pellets for consistent feeding and plasticising on your moulding machine.",
    icon: Microscope,
  },
  {
    title: "Quality inspection",
    description: "Lot samples are tested against the agreed specification before any material is approved.",
    icon: ClipboardCheck,
  },
  {
    title: "Packing & labelling",
    description: "Approved lots are packed with batch identification for full traceability.",
    icon: Package,
  },
  {
    title: "Dispatch",
    description: "Scheduled delivery from Chakan to moulders across Pune, Maharashtra and the rest of India.",
    icon: Truck,
  },
]

export const labInstruments: LabInstrument[] = [
  {
    name: "Melt Flow Index tester",
    measures: "Melt flow rate — confirms processability and lot-to-lot consistency",
    standard: "ISO 1133 / ASTM D1238",
    image: "/images/lab/instruments/mfi-tester.webp",
  },
  {
    name: "Universal Testing Machine",
    measures: "Tensile and flexural strength, modulus and elongation",
    standard: "ISO 527 / ISO 178",
    image: "/images/lab/instruments/universal-testing-machine.webp",
  },
  {
    name: "HDT / VSP tester",
    measures: "Heat deflection temperature and Vicat softening point",
    standard: "ISO 75 / ISO 306",
    image: "/images/lab/instruments/hdt-vsp-tester.webp",
  },
  {
    name: "Colour spectrophotometer",
    measures: "CIE L*a*b* values and ΔE against the approved master",
    standard: "CIE L*a*b*",
    image: "/images/lab/instruments/colour-spectrophotometer.webp",
  },
  {
    name: "Specific gravity tester",
    measures: "Density — verifies filler and glass loading",
    standard: "ISO 1183 / ASTM D792",
    image: "/images/lab/instruments/specific-gravity-tester.webp",
  },
  {
    name: "Muffle furnace",
    measures: "Ash content — confirms glass-fibre and mineral percentage",
    standard: "ISO 3451",
    image: "/images/lab/instruments/muffle-furnace.webp",
  },
  {
    name: "Moisture balance",
    measures: "Residual moisture in pellets before dispatch and moulding",
    standard: "Loss on drying",
    image: "/images/lab/instruments/moisture-balance.webp",
  },
  {
    name: "Melting point apparatus",
    measures: "Melting behaviour for polymer identification and purity",
    standard: "ISO 3146",
    image: "/images/lab/instruments/melting-point-apparatus.webp",
  },
]

/** Instruments without a photo yet — shown as a compact list. */
export const additionalTests = [
  { name: "Izod & Charpy impact tester", standard: "ISO 180 / ISO 179" },
  { name: "Hot air oven", standard: "Conditioning & heat ageing" },
  { name: "Injection moulding machine", standard: "Test specimen preparation" },
]

export const milestones = [
  {
    year: "2022",
    title: "Nikkon Polymers India Pvt. Ltd. incorporated",
    description: "Commercial production begins at our Nighoje plant in the Chakan industrial belt.",
  },
  {
    year: "2024",
    title: "Upgraded to Small Enterprise (MSME)",
    description: "Reclassified from Micro to Small Enterprise under the Udyam registration as volumes grew.",
  },
  {
    year: "2025",
    title: "International Plastics Exhibition, New Delhi",
    description: "Showcased our compounds and colour capabilities at Bharat Mandapam.",
  },
  {
    year: "2026",
    title: "ISO 9001:2015 certified",
    description: "Quality management system certified for the manufacture and supply of Nylon, ABS, PP, PC and PC/ABS.",
  },
  {
    year: "Next",
    title: "IATF 16949 — in progress",
    description: "Working towards the automotive quality management standard to serve OEM and Tier-1 programmes.",
  },
] as const

export const capabilities: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Custom formulation",
    description: "Reinforcement level, impact, flow, heat and UV performance tuned to your part.",
    icon: FlaskConical,
  },
  {
    title: "Colour development",
    description: "Matched to your master chip or RAL/Pantone reference, delivered as pre-coloured compound.",
    icon: Palette,
  },
  {
    title: "Material substitution",
    description: "Cost-engineered alternatives to imported or premium grades, validated on your tool.",
    icon: Layers,
  },
  {
    title: "Trials & approvals",
    description: "Trial lots, test reports and documentation to support your customer approval process.",
    icon: ClipboardCheck,
  },
]
