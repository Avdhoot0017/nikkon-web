/*
 * Product content for the six Nikkon polymer families.
 *
 * Property windows and processing guidelines are TYPICAL industry ranges for
 * each material class, not Nikkon grade data. The UI labels them
 * "Indicative window — confirm against grade TDS".
 *
 * Sources consulted for typical values and processing windows:
 * - BASF Ultramid (PA) and Ultradur (PBT) product range brochures and ISO TDS
 *   (e.g. Ultramid A3WG6 / A3HG6 HR, Ultradur B4300 G6 HR), download.basf.com
 * - Covestro Bayblend (PC/ABS) TDS and "Injection moulding of high quality
 *   moulded parts: drying" white paper, solutions.covestro.com
 * - Autodesk Moldflow material guides for PP, PA6, PA66, PBT, PC+ABS, ABS
 *   (help.autodesk.com)
 * - Bada AG "Processing Guidelines Badadur PBT"; Avient Nymax processing guide
 * - Envalior / Ascend / RTP / SABIC public datasheets via SpecialChem (Omnexus)
 *   and MatWeb for GF-PP, ABS and PA GF15–GF50 property ranges
 * - IEC 60335-1 / IEC 60695-2-12/-13 (glow-wire) and IEC 60112 (CTI) for E&E
 *   requirement context
 */
import type { Product } from "@/lib/types"

export const products: Product[] = [
  // ───────────────────────────────────────────────────────────── PP compounds
  {
    slug: "pp-compounds",
    name: "PP Compounds",
    chemicalName: "Polypropylene",
    code: "PP",
    tagline: "Filled, impact-modified and TPO grades built to your part",
    summary:
      "Talc- and mineral-filled, impact-modified copolymer and TPO compounds that let you hit a stiffness, impact and shrinkage target at the lowest part cost. We tune each formulation to your tool, your wall thickness and your colour.",
    overview: [
      "Polypropylene is the workhorse of automotive interiors, appliance bodies and household products because it is light, chemically resistant and cheap to mould. Base homopolymer or copolymer on its own rarely meets a drawing, though. A door trim needs low-temperature impact and scratch resistance, a washing-machine tub needs creep resistance at 60–90 °C with detergent, and a battery tray needs stiffness without brittleness. That balance comes from the compound, not the base resin.",
      "We compound PP on twin-screw lines with controlled dosing of talc, calcium carbonate, elastomeric impact modifiers, heat and UV stabilisers and pigments. Filler level sets stiffness, HDT and shrinkage; elastomer content sets low-temperature impact; the base resin MFI sets how easily the material fills long, thin-walled tools. We adjust these levers together so the material fits your process window, not the other way round.",
      "Every lot is checked in our own laboratory for MFI, density, filler (ash) content, tensile and impact properties, and colour against your approved standard. If you are replacing an imported or OEM-specified grade, send us the specification or a reference sample and we will benchmark it and propose an equivalent for trial.",
    ],
    keyBenefits: [
      {
        title: "Stiffness–impact balance on demand",
        description:
          "Talc or mineral loading from about 10 to 40 % combined with elastomer modification lets us move flexural modulus and notched impact independently to suit the part.",
      },
      {
        title: "Lower part weight and cost",
        description:
          "At around 0.9–1.25 g/cm³, filled PP is the lightest structural option for many interior and appliance parts, often replacing ABS or heavier engineering resins.",
      },
      {
        title: "Predictable shrinkage and warpage",
        description:
          "Mineral fillers cut and even out mould shrinkage, which helps large flat panels and assemblies hold their fit and flatness.",
      },
      {
        title: "Long-term heat and UV stability",
        description:
          "Stabiliser packages can be matched to the duty: heat ageing for appliance tubs and under-bonnet covers, UV for exterior and agricultural parts.",
      },
      {
        title: "Colour matched in the compound",
        description:
          "We colour in the compound to your master chip, so you avoid separate masterbatch dosing and colour drift at the press.",
      },
    ],
    gradeFamilies: [
      {
        name: "Talc-filled PP",
        tag: "Talc 10–40 %",
        description:
          "Homopolymer or copolymer base with fine talc for higher stiffness, HDT and dimensional stability. The default choice for large interior and appliance mouldings.",
        typicalUses: ["Instrument panel carriers", "HVAC housings", "Washing-machine tubs", "Fan shrouds"],
      },
      {
        name: "Impact-modified copolymer / TPO",
        tag: "Elastomer-modified",
        description:
          "Copolymer PP blended with polyolefin elastomer, often with low talc, for ductile impact down to −30 °C and good paintability or moulded-in-colour appearance.",
        typicalUses: ["Bumper fascias", "Wheel-arch liners", "Door trim panels", "Side cladding"],
      },
      {
        name: "Mineral (CaCO₃) filled PP",
        tag: "Mineral 10–40 %",
        description:
          "Calcium-carbonate filled grades that add stiffness and reduce cost while keeping better impact and surface than equivalent talc loadings.",
        typicalUses: ["Household containers", "Furniture components", "Appliance back covers", "Extruded profiles"],
      },
      {
        name: "UV-stabilised PP",
        tag: "UV / weathering",
        description:
          "UV-stabilised and pigmented grades for parts that see sun, rain and dust, formulated to hold colour and impact for longer outdoor service.",
        typicalUses: ["Exterior mirror bases", "Agricultural sprayer parts", "Irrigation fittings", "Outdoor furniture"],
      },
      {
        name: "Flame-retardant PP",
        tag: "FR V-2 / V-0",
        description:
          "Halogen-free or conventional FR systems formulated to target UL 94 V-2 or V-0 performance at the wall thickness you specify.",
        typicalUses: ["Appliance internal brackets", "Electrical enclosures", "Cable management parts"],
      },
    ],
    properties: [
      { label: "Melt flow index (230 °C / 2.16 kg)", standard: "ISO 1133", unit: "g/10 min", min: 3, max: 40, scaleMax: 50 },
      { label: "Density", standard: "ISO 1183", unit: "g/cm³", min: 0.9, max: 1.25, scaleMax: 1.5 },
      { label: "Tensile strength at yield", standard: "ISO 527", unit: "MPa", min: 18, max: 35, scaleMax: 50 },
      { label: "Flexural modulus", standard: "ISO 178", unit: "MPa", min: 900, max: 3500, scaleMax: 5000 },
      { label: "Notched Izod impact (23 °C)", standard: "ISO 180/1A", unit: "kJ/m²", min: 3, max: 50, scaleMax: 60 },
      { label: "Heat deflection temperature (0.45 MPa)", standard: "ISO 75-2/B", unit: "°C", min: 85, max: 130, scaleMax: 150 },
    ],
    processing: [
      { label: "Drying", value: "Not normally required; 80 °C for 2 h if filled grades have picked up surface moisture" },
      { label: "Melt temperature", value: "200–250 °C" },
      { label: "Mould temperature", value: "20–60 °C (40–60 °C for high-gloss or textured surfaces)" },
      { label: "Injection speed", value: "Medium to fast; fast for thin-walled parts" },
      { label: "Mould shrinkage", value: "0.8–1.2 % filled; 1.2–2.0 % unfilled copolymer" },
      { label: "Regrind", value: "Up to 20 % clean, same-grade regrind, subject to your validation" },
    ],
    industries: ["automotive", "home-appliances", "consumer-household", "agriculture-infrastructure", "electrical-electronics"],
    applications: [
      "Door trim panels",
      "Instrument panel carriers",
      "Bumper fascias",
      "Wheel-arch liners",
      "Battery trays",
      "HVAC housings",
      "Washing-machine tubs",
      "Refrigerator crisper trays",
      "Air-cooler bodies",
      "Household storage containers",
      "Agricultural sprayer tanks",
      "Moulded furniture",
    ],
    processes: ["Injection moulding", "Extrusion", "Blow moulding"],
    image: {
      src: "/images/products/pp-compounds.webp",
      alt: "Natural polypropylene compound pellets",
    },
    infographic: {
      src: "/images/products/infographics/pp-compounds.webp",
      alt: "Application areas for Nikkon PP compounds across automotive, appliance, household and agricultural parts",
    },
    faqs: [
      {
        question: "Can you match an existing imported or OEM-approved PP grade?",
        answer:
          "Yes. Share the grade name, OEM material specification or a reference sample. We test it for MFI, density, ash content, tensile, flexural and impact properties, propose an equivalent formulation and supply a trial lot for moulding at your end.",
      },
      {
        question: "How do I choose between talc-filled PP and TPO?",
        answer:
          "Talc-filled grades suit parts that need stiffness, flatness and heat resistance, such as carriers, housings and tubs. TPO suits parts that must absorb impact or flex without cracking, especially at low temperature, such as bumpers, cladding and wheel-arch liners. Many trims sit in between, and we can tune talc and elastomer levels to your target.",
      },
      {
        question: "Can you colour-match to a master chip?",
        answer:
          "Yes. Send us your master chip or plaque and the light source and ΔE tolerance you approve against. We match on a spectrophotometer, mould a plaque for your sign-off and use it as the colour standard for every subsequent lot.",
      },
      {
        question: "What volumes and packaging do you work with?",
        answer:
          "Share your part, annual volume and call-off pattern and we will propose a trial lot and a supply plan to suit. Material is supplied as dry pellets in sealed, labelled bags with lot identification for traceability.",
      },
    ],
  },

  // ──────────────────────────────────────────────────── Glass-filled PP (GFPP)
  {
    slug: "glass-filled-polypropylene",
    name: "Glass-Filled PP",
    chemicalName: "Glass fibre reinforced polypropylene",
    code: "PP-GF",
    tagline: "Chemically coupled glass-fibre PP for structural, load-bearing parts",
    summary:
      "Short glass-fibre reinforced PP from 10 to 40 % glass, chemically coupled for high strength, stiffness and heat resistance at a lower weight and cost than many nylon parts. Designed for brackets, carriers, fan systems and appliance structures.",
    overview: [
      "Glass fibre turns polypropylene from a commodity into a structural material. At 30 % glass a well-coupled compound can roughly triple flexural modulus and raise heat deflection temperature by more than 50 °C compared with unfilled homopolymer. That is why GF-PP now carries front-end carriers, fan shrouds, pump housings and appliance structures that once needed PA6 or metal.",
      "The difference between a good and a poor GF-PP is in the coupling and the fibre length. We use maleic-anhydride grafted coupling agents to bond the polypropylene to the glass surface, and side-feed the fibre into the melt so that it keeps as much length as possible through compounding. Good coupling gives tensile strength close to that of unreinforced nylon. Poor coupling gives a stiff but brittle part that fails at the first clip or boss.",
      "Because GF-PP does not absorb moisture, its properties do not drop the way nylon's do after conditioning. That makes it a strong cost-down candidate where a part is wet in service, sees detergent or coolant, or must hold tight dimensions in humid conditions. Our team can review your part and loads to tell you honestly whether GF-PP is a safe substitute or whether you should stay with nylon.",
    ],
    keyBenefits: [
      {
        title: "Strength and stiffness from coupled glass",
        description:
          "Chemically coupled 10–40 % glass fibre gives tensile strength up to roughly 110 MPa and flexural modulus up to about 9,000 MPa.",
      },
      {
        title: "Heat resistance under load",
        description:
          "HDT at 1.8 MPa of around 120–155 °C suits under-bonnet covers, fan systems and appliance parts near motors and heaters.",
      },
      {
        title: "No moisture-related property loss",
        description:
          "Unlike polyamides, GF-PP does not need drying to perform and does not lose stiffness with humidity, so properties stay stable in wet service.",
      },
      {
        title: "Cost-down against PA6 GF",
        description:
          "Lower density and resin cost make GF-PP a realistic replacement for glass-filled nylon in many non-critical structural parts.",
      },
      {
        title: "Chemical and detergent resistance",
        description:
          "Polypropylene's resistance to water, detergents, glycol coolants and many acids carries over to the reinforced grades.",
      },
    ],
    gradeFamilies: [
      {
        name: "General-purpose coupled GF-PP",
        tag: "GF 10–40 %",
        description:
          "Homopolymer-based, chemically coupled grades for the best balance of strength, stiffness and HDT at each glass level.",
        typicalUses: ["Fan shrouds and blades", "Front-end module carriers", "Pump housings", "Brackets"],
      },
      {
        name: "Heat-stabilised GF-PP",
        tag: "GF 20–40 % HS",
        description:
          "Enhanced long-term heat-ageing packages for continuous exposure near engines, motors and heating elements.",
        typicalUses: ["Under-bonnet covers", "Battery boxes", "Washing-machine drum supports", "Dishwasher components"],
      },
      {
        name: "Impact-modified GF-PP",
        tag: "GF 15–30 % IM",
        description:
          "Copolymer or elastomer-modified base for parts that must survive clip insertion, drop or vibration without cracking.",
        typicalUses: ["Seat structures", "Door modules", "Clips and fastener housings"],
      },
      {
        name: "Glass and mineral hybrid PP",
        tag: "GF + mineral",
        description:
          "Combined glass fibre and mineral filler to reduce warpage on large flat parts while keeping useful stiffness.",
        typicalUses: ["Appliance base frames", "Large covers and panels", "Air-cooler structures"],
      },
    ],
    properties: [
      { label: "Melt flow index (230 °C / 2.16 kg)", standard: "ISO 1133", unit: "g/10 min", min: 2, max: 15, scaleMax: 20 },
      { label: "Density", standard: "ISO 1183", unit: "g/cm³", min: 0.97, max: 1.23, scaleMax: 1.5 },
      { label: "Tensile strength", standard: "ISO 527", unit: "MPa", min: 40, max: 110, scaleMax: 150 },
      { label: "Flexural modulus", standard: "ISO 178", unit: "MPa", min: 2500, max: 9000, scaleMax: 10000 },
      { label: "Notched Izod impact (23 °C)", standard: "ISO 180/1A", unit: "kJ/m²", min: 5, max: 14, scaleMax: 20 },
      { label: "Heat deflection temperature (1.8 MPa)", standard: "ISO 75-2/A", unit: "°C", min: 120, max: 155, scaleMax: 200 },
    ],
    processing: [
      { label: "Drying", value: "Not normally required; 80 °C for 2 h if stored open or in humid conditions" },
      { label: "Melt temperature", value: "220–260 °C" },
      { label: "Mould temperature", value: "40–70 °C (higher end for better surface and fibre wet-out)" },
      { label: "Screw and back pressure", value: "Low back pressure and moderate screw speed to limit fibre breakage" },
      { label: "Mould shrinkage", value: "0.3–0.6 % in flow, 0.6–1.2 % across flow (anisotropic)" },
      { label: "Gating", value: "Generous gates and runners; position gates so fibre orientation follows the main load path" },
    ],
    industries: ["automotive", "home-appliances", "electrical-electronics", "agriculture-infrastructure"],
    applications: [
      "Front-end module carriers",
      "Radiator fan shrouds",
      "Cooling-fan blades",
      "Battery boxes and trays",
      "Seat structures",
      "Door module carriers",
      "Washing-machine drum supports",
      "Air-cooler and AC fan housings",
      "Pump and filter housings",
      "Dishwasher components",
      "Structural brackets",
    ],
    processes: ["Injection moulding", "Extrusion"],
    image: {
      src: "/images/products/glass-filled-polypropylene.webp",
      alt: "Black glass-reinforced moulded structural component",
    },
    infographic: {
      src: "/images/products/infographics/glass-filled-polypropylene.webp",
      alt: "Application areas for Nikkon glass-filled polypropylene in automotive structures, fans and appliance parts",
    },
    faqs: [
      {
        question: "Can GF-PP replace PA6 GF30 in my part?",
        answer:
          "Often, but not always. GF-PP is lighter, cheaper and unaffected by moisture, but it has a lower HDT, lower creep resistance at high temperature and lower strength than a dry PA6 GF30. Share the drawing, loads and service temperature and we will tell you whether a substitution is realistic, then support a trial and validation.",
      },
      {
        question: "Why does my GF-PP part warp, and what can you change?",
        answer:
          "Glass fibres shrink less along the flow direction than across it, so parts with uneven fibre orientation warp. Gate position, wall thickness and mould temperature matter most. On the material side we can lower glass content, add mineral filler or use a hybrid grade to reduce anisotropy.",
      },
      {
        question: "How do you confirm the glass content in each lot?",
        answer:
          "We measure ash content in a muffle furnace for every lot, alongside MFI, density and mechanical tests. Results are reported on the batch test report that ships with the material.",
      },
      {
        question: "Can you supply GF-PP in black or matched colours?",
        answer:
          "Yes. Most structural parts are supplied in black, and we also colour-match to your master chip. Note that glass fibre at the surface affects gloss, so we will agree the appearance standard with you on a moulded plaque.",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────── ABS compounds
  {
    slug: "abs-compounds",
    name: "ABS Compounds",
    chemicalName: "Acrylonitrile butadiene styrene",
    code: "ABS",
    tagline: "Tough, glossy ABS for visible housings and trims",
    summary:
      "General-purpose, high-impact, heat-resistant and flame-retardant ABS compounds for parts where appearance matters as much as toughness. Coloured to your standard and tuned for your flow length and surface finish.",
    overview: [
      "ABS is the default material for visible plastic parts that must look good and survive handling: appliance fascias, switch plates, consoles and grilles. The styrene–acrylonitrile phase gives stiffness, gloss and chemical resistance, and the butadiene rubber gives impact strength. Shifting the rubber content and molecular weight moves the balance between flow, gloss and toughness.",
      "We compound ABS to fit your application. For thin-walled housings we target higher flow; for parts that see drops or snap-fit assembly we raise rubber content; for parts near lamps or heaters we use heat-resistant grades with higher HDT; and for electrical enclosures we formulate flame-retardant grades. Colour is built in during compounding, so you can mould directly from the bag.",
      "Surface defects in ABS such as splay, silver streaks and flow lines usually trace back to moisture or melt temperature. We dry our output before packing and can advise on your drying and moulding settings, especially for high-gloss and painted or plated parts, where the tolerance for error is small.",
    ],
    keyBenefits: [
      {
        title: "Class-A appearance",
        description:
          "High gloss or uniform texture, with good paintability and, in platable grades, a surface suited to chrome electroplating.",
      },
      {
        title: "Toughness at room and low temperature",
        description:
          "Notched Izod impact typically in the 10–35 kJ/m² range, with high-impact grades for snap fits and drop-prone parts.",
      },
      {
        title: "Dimensional accuracy",
        description:
          "Low, uniform shrinkage of about 0.4–0.7 % helps tight-fitting assemblies and multi-part housings line up.",
      },
      {
        title: "Easy to mould",
        description:
          "A wide processing window, quick cycle times and good flow into fine detail and ribs.",
      },
      {
        title: "Moulded-in colour",
        description:
          "Matched to your master chip, so you avoid secondary painting where the design allows.",
      },
    ],
    gradeFamilies: [
      {
        name: "General-purpose ABS",
        tag: "GP / medium impact",
        description:
          "Balanced flow, gloss and impact for most housings and trims. Available in natural and matched colours.",
        typicalUses: ["Appliance housings", "Control panels", "Small-appliance bodies"],
      },
      {
        name: "High-impact ABS",
        tag: "HI",
        description:
          "Higher rubber content for better notched impact and snap-fit performance, with some trade-off in stiffness and gloss.",
        typicalUses: ["Helmets and protective covers", "Luggage shells", "Vacuum-cleaner bodies"],
      },
      {
        name: "Heat-resistant ABS",
        tag: "HR / high HDT",
        description:
          "Formulated for higher HDT so parts near lamps, motors and heating elements hold their shape.",
        typicalUses: ["Interior trims", "Lamp housings", "Hair-dryer and iron bodies"],
      },
      {
        name: "Flame-retardant ABS",
        tag: "FR V-0",
        description:
          "Flame-retardant systems formulated to target UL 94 V-0 performance at the wall thickness you specify.",
        typicalUses: ["Electrical enclosures", "Switchgear covers", "Adapter and charger housings"],
      },
      {
        name: "Platable ABS",
        tag: "Electroplating",
        description:
          "Controlled rubber-particle morphology for consistent etch and good plating adhesion on decorative chrome parts.",
        typicalUses: ["Radiator grilles", "Emblems and badges", "Sanitary fittings", "Decorative knobs"],
      },
    ],
    properties: [
      { label: "Melt flow index (220 °C / 10 kg)", standard: "ISO 1133", unit: "g/10 min", min: 5, max: 40, scaleMax: 50 },
      { label: "Density", standard: "ISO 1183", unit: "g/cm³", min: 1.04, max: 1.2, scaleMax: 1.5 },
      { label: "Tensile strength at yield", standard: "ISO 527", unit: "MPa", min: 35, max: 50, scaleMax: 70 },
      { label: "Flexural modulus", standard: "ISO 178", unit: "MPa", min: 1800, max: 2600, scaleMax: 3500 },
      { label: "Notched Izod impact (23 °C)", standard: "ISO 180/1A", unit: "kJ/m²", min: 10, max: 35, scaleMax: 50 },
      { label: "Heat deflection temperature (1.8 MPa)", standard: "ISO 75-2/A", unit: "°C", min: 75, max: 105, scaleMax: 150 },
    ],
    processing: [
      { label: "Drying", value: "80–85 °C for 2–4 h in a dehumidifying dryer" },
      { label: "Moisture limit", value: "≤ 0.1 % (≤ 0.05 % for high-gloss, painted or plated parts)" },
      { label: "Melt temperature", value: "220–260 °C (FR grades at the lower end)" },
      { label: "Mould temperature", value: "40–80 °C (60–80 °C for high gloss and plating)" },
      { label: "Mould shrinkage", value: "0.4–0.7 %" },
      { label: "Residence time", value: "Keep short; avoid long holds at high melt temperature to prevent yellowing" },
    ],
    industries: ["automotive", "home-appliances", "electrical-electronics", "consumer-household"],
    applications: [
      "Refrigerator door liners and trims",
      "Washing-machine control panels",
      "Air-conditioner indoor-unit grilles",
      "Mixer-grinder bodies",
      "Vacuum-cleaner housings",
      "Interior console trims",
      "Radiator grilles",
      "Two-wheeler panels",
      "Switch plates and electrical enclosures",
      "Remote-control housings",
      "Sanitary fittings",
    ],
    processes: ["Injection moulding", "Extrusion"],
    image: {
      src: "/images/products/abs-compounds.webp",
      alt: "Glossy white moulded housings of a smart camera, sensor and lamp",
    },
    infographic: {
      src: "/images/products/infographics/abs-compounds.webp",
      alt: "Application areas for Nikkon ABS compounds in appliances, automotive trims and electrical housings",
    },
    faqs: [
      {
        question: "What causes silver streaks on my ABS parts?",
        answer:
          "Most often moisture. ABS absorbs water from the air and needs drying at 80–85 °C for 2–4 hours before moulding. Excessive melt temperature or long residence time can cause similar marks. Share your dryer and barrel settings and we will help you narrow it down.",
      },
      {
        question: "Can you colour-match ABS to a master chip?",
        answer:
          "Yes. We match on a spectrophotometer against your chip under the light source you specify, mould a plaque for your approval and hold that plaque as the standard for every later lot.",
      },
      {
        question: "Do you offer grades for electroplating or painting?",
        answer:
          "Yes. Platable ABS needs controlled rubber morphology for consistent etching. Tell us your plating or painting line and process and we will recommend a starting grade and support trials with your plater.",
      },
      {
        question: "How do we start a trial with you?",
        answer:
          "Share the part, the grade or specification you use today, your colour and your annual volume. We will propose a formulation and supply a trial lot with its batch test report.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────── PA6 / PA66
  {
    slug: "nylon-pa6-pa66",
    name: "Nylon PA6 & PA66",
    chemicalName: "Polyamide 6 and polyamide 66",
    code: "PA",
    tagline: "Glass-reinforced nylons for heat, load and fatigue",
    summary:
      "PA6 and PA66 compounds from unreinforced to 50 % glass fibre, with impact-modified, heat-stabilised and flame-retardant options. Built for under-bonnet, electrical and mechanical parts that must hold strength at temperature.",
    overview: [
      "Polyamides are the engineering backbone of under-bonnet and electrical parts. PA66 melts at about 260 °C and PA6 at about 220 °C, and with glass fibre both keep useful stiffness well above 150 °C. They also resist oils, fuels and greases and have good fatigue and wear behaviour. That combination explains why they carry engine covers, radiator end tanks, brake-fluid reservoirs, gears and circuit-breaker housings.",
      "We compound PA6 and PA66 with glass fibre from 15 to 50 %, impact modifiers, heat stabilisers and flame-retardant systems. Glass is side-fed to protect fibre length, and moisture is controlled through drying and packing because polyamide starts picking up water as soon as it is exposed to air. PA6 is easier to process and gives a better surface; PA66 offers a higher melting point and better retention of stiffness at temperature. We help you choose between them on the basis of the part, not habit.",
      "Moisture is the most important design and processing variable for nylon. Datasheets quote dry-as-moulded values, but parts in service absorb water and lose stiffness while gaining toughness. Our team will discuss conditioned properties, drying and moisture control at the press so your part performs the way it was designed.",
    ],
    keyBenefits: [
      {
        title: "High strength and stiffness",
        description:
          "Glass-reinforced grades reach tensile strength above 200 MPa and flexural modulus above 14,000 MPa (dry), suited to metal replacement.",
      },
      {
        title: "Heat resistance under load",
        description:
          "HDT at 1.8 MPa of roughly 200–255 °C for GF30 grades, with heat-stabilised systems for long-term exposure in engine bays.",
      },
      {
        title: "Oil, fuel and coolant resistance",
        description:
          "Resists hydrocarbons, greases and, in hydrolysis-stabilised grades, glycol coolants for cooling-system parts.",
      },
      {
        title: "Fatigue and wear performance",
        description:
          "Good resistance to cyclic loading and sliding wear for gears, bushes, clips and moving parts.",
      },
      {
        title: "Electrical grades",
        description:
          "Flame-retardant and high-CTI formulations for connectors, terminal blocks and switchgear.",
      },
    ],
    gradeFamilies: [
      {
        name: "Glass-fibre reinforced PA6 / PA66",
        tag: "GF 15–50 %",
        description:
          "The core structural family. Higher glass gives more stiffness and strength; PA66 adds heat resistance, PA6 adds surface quality and easier processing.",
        typicalUses: ["Engine covers", "Brackets and mounts", "Mirror brackets", "Power-tool housings"],
      },
      {
        name: "Heat-stabilised PA66 GF",
        tag: "GF 30–35 % HS",
        description:
          "Heat-stabilised and hydrolysis-resistant grades for continuous exposure to hot air, oil and glycol coolant.",
        typicalUses: ["Radiator end tanks", "Intake components", "Thermostat housings", "Coolant pipes"],
      },
      {
        name: "Impact-modified PA6",
        tag: "Unfilled / GF IM",
        description:
          "Elastomer-modified grades for high toughness at low temperature, including when dry-as-moulded.",
        typicalUses: ["Cable ties", "Clips and fasteners", "Two-wheeler panels", "Sports goods"],
      },
      {
        name: "Flame-retardant PA6 / PA66",
        tag: "FR V-0",
        description:
          "Formulated to target UL 94 V-0 and glow-wire requirements for electrical parts, with attention to CTI for live components.",
        typicalUses: ["MCB and switchgear housings", "Terminal blocks", "Connectors", "Contactors"],
      },
      {
        name: "Unreinforced and lubricated PA",
        tag: "Unfilled / wear",
        description:
          "Natural, heat-stabilised and internally lubricated grades for tough, low-friction parts.",
        typicalUses: ["Gears", "Bushes", "Rollers", "Wear strips"],
      },
    ],
    properties: [
      { label: "Density", standard: "ISO 1183", unit: "g/cm³", min: 1.13, max: 1.57, scaleMax: 2 },
      { label: "Tensile strength (dry)", standard: "ISO 527", unit: "MPa", min: 60, max: 230, scaleMax: 250 },
      { label: "Flexural modulus (dry)", standard: "ISO 178", unit: "MPa", min: 2500, max: 15000, scaleMax: 18000 },
      { label: "Notched Izod impact (23 °C, dry)", standard: "ISO 180/1A", unit: "kJ/m²", min: 4, max: 20, scaleMax: 25 },
      { label: "Heat deflection temperature (1.8 MPa)", standard: "ISO 75-2/A", unit: "°C", min: 60, max: 255, scaleMax: 300 },
      { label: "Glass fibre content", standard: "ISO 3451 (ash)", unit: "%", min: 0, max: 50, scaleMax: 60 },
    ],
    processing: [
      { label: "Drying", value: "80 °C for 4–6 h in a dehumidifying dryer (dew point −30 °C or lower)" },
      { label: "Moisture limit", value: "0.05–0.2 %; avoid over-drying, which can yellow the material" },
      { label: "Melt temperature", value: "PA6: 240–280 °C · PA66: 280–300 °C" },
      { label: "Mould temperature", value: "60–90 °C; 80–100 °C for best surface on glass-filled grades" },
      { label: "Mould shrinkage", value: "Unfilled 1.0–1.5 %; GF30 about 0.3–0.5 % in flow, 0.8–1.2 % across flow" },
      { label: "Residence time", value: "Keep below about 10 min at melt temperature to avoid degradation" },
      { label: "Bag handling", value: "Use straight from sealed bags; reseal or re-dry opened bags" },
    ],
    industries: ["automotive", "electrical-electronics", "home-appliances", "consumer-household", "agriculture-infrastructure"],
    applications: [
      "Engine covers",
      "Radiator end tanks",
      "Air-intake components",
      "Brake-fluid reservoirs",
      "Mirror brackets",
      "Gears and bushes",
      "MCB and switchgear housings",
      "Terminal blocks and connectors",
      "Power-tool housings",
      "Cable ties and clips",
      "Ceiling-fan components",
      "Pump impellers",
    ],
    processes: ["Injection moulding", "Extrusion"],
    image: {
      src: "/images/products/nylon-pa6-pa66.webp",
      alt: "Precision moulded engineering-plastic gears",
    },
    infographic: {
      src: "/images/products/infographics/nylon-pa6-pa66.webp",
      alt: "Application areas for Nikkon PA6 and PA66 compounds in under-bonnet, electrical and mechanical parts",
    },
    faqs: [
      {
        question: "Should I use PA6 or PA66?",
        answer:
          "Choose PA66 when the part must hold stiffness close to 200 °C or sees continuous high heat, such as radiator end tanks or engine-bay parts. Choose PA6 when you want easier processing, a better surface finish and lower cost at moderate temperatures. Share the operating temperature and loads and we will recommend one.",
      },
      {
        question: "Why do my nylon parts behave differently after a few weeks?",
        answer:
          "Polyamide absorbs moisture from the air after moulding. Stiffness and strength fall and toughness rises until the part reaches equilibrium. Design against conditioned properties for parts in humid service, and talk to us about grades that reduce this effect.",
      },
      {
        question: "How should I dry your nylon compounds?",
        answer:
          "Polyamide should be moulded dry. If a bag has been opened or stored in humid conditions, dry at 80 °C for 4–6 hours in a dehumidifying dryer. Avoid long drying at high temperature, which can discolour natural and light-coloured grades.",
      },
      {
        question: "Can you supply a batch test report with each lot?",
        answer:
          "Yes. Each lot ships with a batch test report covering the parameters we agree with you, typically MFI or viscosity, density, glass (ash) content, moisture and key mechanical properties.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────── PBT
  {
    slug: "pbt",
    name: "PBT Compounds",
    chemicalName: "Polybutylene terephthalate",
    code: "PBT",
    tagline: "Dimensionally stable PBT for connectors and precision parts",
    summary:
      "Unreinforced, glass-reinforced and flame-retardant PBT for precision electrical and automotive parts. Low moisture uptake, good electrical insulation and fast crystallisation for short cycles.",
    overview: [
      "PBT is the polyester of choice for precision electrical and electronic parts. It absorbs far less water than nylon, typically under 0.5 % at saturation, so its dimensions and electrical properties hardly change between the dry box and humid service. It also crystallises fast, which gives short cycle times and crisp detail in small, multi-cavity connector tools.",
      "We offer PBT unreinforced for tough, smooth-surfaced parts, glass-reinforced from 10 to 30 % for stiffness and heat resistance, and flame-retardant for live electrical parts. Glass-reinforced PBT reaches an HDT of around 200–210 °C at 1.8 MPa, while unreinforced grades keep good impact and surface finish. Flame-retardant grades are formulated with comparative tracking index (CTI) in mind, because tracking resistance often decides whether a material is safe for a live component.",
      "PBT is unforgiving of moisture in the melt. Wet material hydrolyses in the barrel, and the parts look fine but are brittle. Our material is dried before packing, and we recommend drying at your end to below 0.04 % moisture before moulding. We can support you with process settings and with moisture checks during trials.",
    ],
    keyBenefits: [
      {
        title: "Dimensional stability",
        description:
          "Low moisture absorption keeps precision parts, snap fits and pin positions on size in humid Indian conditions.",
      },
      {
        title: "Electrical insulation",
        description:
          "Good dielectric strength and tracking resistance for connectors, terminal blocks and switch components.",
      },
      {
        title: "Heat resistance with glass",
        description:
          "GF30 grades reach an HDT of around 200–210 °C at 1.8 MPa, suitable for parts near lamps, motors and solder.",
      },
      {
        title: "Fast cycles",
        description:
          "Rapid crystallisation gives short cooling times and suits high-cavitation tools.",
      },
      {
        title: "Chemical resistance",
        description:
          "Resists fuels, oils, greases and many cleaning agents at room temperature.",
      },
    ],
    gradeFamilies: [
      {
        name: "Unreinforced PBT",
        tag: "Unfilled",
        description:
          "Tough, smooth-surfaced grades for housings, keycaps and parts that need good surface finish and moderate stiffness.",
        typicalUses: ["Keycaps", "Small housings", "Coil bobbins", "Extruded fibre-optic tubes"],
      },
      {
        name: "Glass-fibre reinforced PBT",
        tag: "GF 10–30 %",
        description:
          "Higher stiffness, strength and HDT for structural precision parts and sensor housings.",
        typicalUses: ["Sensor housings", "Wiper and mirror components", "Lamp sockets", "Motor end caps"],
      },
      {
        name: "Flame-retardant PBT",
        tag: "FR V-0",
        description:
          "Unreinforced or glass-reinforced grades formulated to target UL 94 V-0, with attention to CTI and glow-wire behaviour for live parts.",
        typicalUses: ["Connectors", "Terminal blocks", "Relay and contactor parts", "MCB components"],
      },
      {
        name: "Impact-modified and low-warp PBT",
        tag: "IM / low warp",
        description:
          "Toughened or glass-and-mineral grades for parts that need better impact or flatness than standard GF PBT.",
        typicalUses: ["Door-handle parts", "Covers and lids", "Appliance knobs"],
      },
    ],
    properties: [
      { label: "Density", standard: "ISO 1183", unit: "g/cm³", min: 1.3, max: 1.68, scaleMax: 2 },
      { label: "Tensile strength", standard: "ISO 527", unit: "MPa", min: 50, max: 140, scaleMax: 175 },
      { label: "Flexural modulus", standard: "ISO 178", unit: "MPa", min: 2400, max: 10000, scaleMax: 12000 },
      { label: "Notched Izod impact (23 °C)", standard: "ISO 180/1A", unit: "kJ/m²", min: 4, max: 11, scaleMax: 15 },
      { label: "Heat deflection temperature (1.8 MPa)", standard: "ISO 75-2/A", unit: "°C", min: 55, max: 210, scaleMax: 250 },
      { label: "Comparative tracking index", standard: "IEC 60112", unit: "V", min: 175, max: 600, scaleMax: 700 },
    ],
    processing: [
      { label: "Drying", value: "120 °C for 2–4 h in a dehumidifying dryer" },
      { label: "Moisture limit", value: "≤ 0.04 % (≤ 0.02 % recommended)" },
      { label: "Melt temperature", value: "250–275 °C" },
      { label: "Mould temperature", value: "60–100 °C (80 °C or above for best surface and crystallinity)" },
      { label: "Mould shrinkage", value: "Unfilled 1.5–2.0 %; GF30 about 0.3–0.6 % in flow, 0.8–1.2 % across flow" },
      { label: "Residence time", value: "Keep short; long holds at high temperature degrade the melt and FR systems" },
    ],
    industries: ["electrical-electronics", "automotive", "home-appliances"],
    applications: [
      "Electrical connectors",
      "Terminal blocks",
      "Relay and contactor housings",
      "MCB components",
      "Lamp sockets and holders",
      "Sensor housings",
      "Ignition and coil components",
      "Wiper and mirror parts",
      "Motor end caps",
      "Iron and toaster parts",
      "Keycaps",
    ],
    processes: ["Injection moulding", "Extrusion"],
    image: {
      src: "/images/products/pbt.webp",
      alt: "Moulded connector housing on an electronic circuit board",
    },
    infographic: {
      src: "/images/products/infographics/pbt.webp",
      alt: "Application areas for Nikkon PBT compounds in connectors, sensors and electrical components",
    },
    faqs: [
      {
        question: "When should I choose PBT over PA66 for a connector?",
        answer:
          "Choose PBT when dimensional and electrical stability in humid conditions matters most, because it absorbs much less moisture than nylon. Choose PA66 when you need higher heat resistance, higher toughness or better fatigue performance, such as for latching features. We can help you weigh the trade-off for your design.",
      },
      {
        question: "My PBT parts look fine but crack in assembly. Why?",
        answer:
          "The usual cause is moisture in the melt. Wet PBT hydrolyses in the barrel, which cuts molecular weight and makes parts brittle without any visible defect. Dry at 120 °C to below 0.04 % moisture and keep residence time short. We can help check your drying set-up during a trial.",
      },
      {
        question: "Do your flame-retardant grades meet glow-wire requirements?",
        answer:
          "We formulate FR grades with UL 94, glow-wire and CTI requirements in mind. The required values depend on your end-product standard, so share the specification and we will propose a grade and supply samples for your approval testing.",
      },
      {
        question: "Which documents do you provide with PBT?",
        answer:
          "Each lot ships with a batch test report. TDS and SDS are available on request. Tell us about any additional documents your customer needs and we will tell you what we can provide.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────── PC/ABS
  {
    slug: "pc-abs",
    name: "PC/ABS Blends",
    chemicalName: "Polycarbonate / acrylonitrile butadiene styrene",
    code: "PC/ABS",
    tagline: "Polycarbonate toughness with ABS flow and finish",
    summary:
      "PC/ABS blends that combine polycarbonate's impact strength and heat resistance with ABS's flow and surface. General-purpose, flame-retardant and high-heat grades for interiors, housings and electrical enclosures.",
    overview: [
      "PC/ABS bridges the gap between ABS and polycarbonate. Polycarbonate brings notched impact strength, heat resistance and low-temperature ductility; ABS brings easier flow, a lower processing temperature and less sensitivity to notches and stress cracking. The ratio between the two sets HDT, toughness and price, so the blend can be tuned closely to a part.",
      "In automotive interiors, PC/ABS is used for instrument-panel retainers, centre consoles, pillar trims and air vents, where it must pass impact and heat-ageing tests and still accept paint or soft-touch coatings. In electrical and electronic products, flame-retardant PC/ABS is used for chargers, meter housings, UPS and inverter enclosures, where thin walls must meet flammability requirements.",
      "We compound general-purpose, high-heat and flame-retardant PC/ABS with colour matched in the compound. Polycarbonate degrades if it is moulded wet or overheated, so we dry the material before packing and will help you set up drying and melt temperatures to protect impact performance and surface quality.",
    ],
    keyBenefits: [
      {
        title: "High impact, including at low temperature",
        description:
          "Notched Izod typically around 30–60 kJ/m² for general-purpose grades, with ductile behaviour well below 0 °C.",
      },
      {
        title: "Higher heat than ABS",
        description:
          "HDT at 1.8 MPa of roughly 85–120 °C, depending on PC content, for interiors that face Indian summer cabin temperatures.",
      },
      {
        title: "Good surface for paint and coatings",
        description:
          "Uniform surface that accepts paint, soft-touch coatings and textures well.",
      },
      {
        title: "Thin-wall flame retardancy",
        description:
          "FR grades formulated to target UL 94 V-0 at thin walls for compact electrical enclosures.",
      },
      {
        title: "Dimensional accuracy",
        description:
          "Low, uniform shrinkage of about 0.5–0.7 % for snap fits and multi-part assemblies.",
      },
    ],
    gradeFamilies: [
      {
        name: "General-purpose PC/ABS",
        tag: "GP",
        description:
          "Balanced impact, flow and heat for interior trims and housings. Available in natural, black and matched colours.",
        typicalUses: ["Centre consoles", "Pillar trims", "Mobile and laptop accessories"],
      },
      {
        name: "Flame-retardant PC/ABS",
        tag: "FR V-0",
        description:
          "Formulated to target UL 94 V-0 at thin walls, for enclosures that carry mains voltage or batteries.",
        typicalUses: ["Chargers and adapters", "Energy-meter housings", "UPS and inverter enclosures", "EV charger housings"],
      },
      {
        name: "High-heat PC/ABS",
        tag: "High PC / high HDT",
        description:
          "Higher polycarbonate content for parts that see higher service temperatures or long heat ageing.",
        typicalUses: ["Instrument-panel retainers", "Air vents and louvres", "Lamp-adjacent parts"],
      },
    ],
    properties: [
      { label: "Melt flow index (260 °C / 5 kg)", standard: "ISO 1133", unit: "g/10 min", min: 10, max: 30, scaleMax: 40 },
      { label: "Density", standard: "ISO 1183", unit: "g/cm³", min: 1.1, max: 1.2, scaleMax: 1.5 },
      { label: "Tensile strength at yield", standard: "ISO 527", unit: "MPa", min: 45, max: 60, scaleMax: 80 },
      { label: "Flexural modulus", standard: "ISO 178", unit: "MPa", min: 2000, max: 2700, scaleMax: 3500 },
      { label: "Notched Izod impact (23 °C)", standard: "ISO 180/1A", unit: "kJ/m²", min: 10, max: 60, scaleMax: 70 },
      { label: "Heat deflection temperature (1.8 MPa)", standard: "ISO 75-2/A", unit: "°C", min: 85, max: 120, scaleMax: 150 },
    ],
    processing: [
      { label: "Drying", value: "100–110 °C for 2–4 h in a dehumidifying dryer (FR grades about 90 °C)" },
      { label: "Moisture limit", value: "≤ 0.02 %" },
      { label: "Melt temperature", value: "250–280 °C (FR grades 240–260 °C)" },
      { label: "Mould temperature", value: "60–90 °C" },
      { label: "Mould shrinkage", value: "0.5–0.7 %" },
      { label: "Residence time", value: "Keep short, especially for FR grades, to avoid splay and loss of impact" },
    ],
    industries: ["automotive", "electrical-electronics", "home-appliances", "consumer-household"],
    applications: [
      "Instrument-panel retainers",
      "Centre consoles",
      "Pillar trims",
      "Air vents and louvres",
      "Two-wheeler meter housings",
      "Mobile chargers and adapters",
      "Energy-meter housings",
      "UPS and inverter enclosures",
      "EV charger housings",
      "Laptop and printer housings",
      "Appliance control panels",
    ],
    processes: ["Injection moulding", "Extrusion"],
    image: {
      src: "/images/products/pc-abs.webp",
      alt: "Moulded automotive interior console bezel",
    },
    infographic: {
      src: "/images/products/infographics/pc-abs.webp",
      alt: "Application areas for Nikkon PC/ABS compounds in automotive interiors and electrical enclosures",
    },
    faqs: [
      {
        question: "When should I move from ABS to PC/ABS?",
        answer:
          "Consider PC/ABS when ABS fails a heat-ageing test, cracks in a low-temperature impact test, or cannot reach the flammability rating you need at your wall thickness. PC/ABS costs more than ABS, so we can help you choose the lowest PC content that passes.",
      },
      {
        question: "Why are my PC/ABS parts showing splay or losing impact strength?",
        answer:
          "Polycarbonate hydrolyses if moulded wet. Dry at 100–110 °C to below 0.02 % moisture, avoid melt temperatures above the recommended range, and keep residence time short. FR grades are more sensitive to heat, so run them at the lower end of the melt window.",
      },
      {
        question: "Can you colour-match PC/ABS for visible interior parts?",
        answer:
          "Yes. We match to your master chip on a spectrophotometer and approve a moulded plaque with you. For painted or coated parts we will match the base colour your paint shop asks for.",
      },
      {
        question: "What do you need from us to propose a PC/ABS grade?",
        answer:
          "Share the part drawing or photo, wall thickness, the specification or grade you use today, test requirements (impact, heat ageing, flammability), colour and annual volume. We will come back with a recommendation and a trial lot.",
      },
    ],
  },
]
