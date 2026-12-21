/*
 * Industry content. India-specific context is kept qualitative.
 *
 * Sources consulted:
 * - KPMG, "Changing tides of the Pune automotive industry" (2024),
 *   assets.kpmg.com — Chakan–Talegaon cluster OEMs and supplier base
 * - Autocar Professional, "Western India: an automotive powerhouse";
 *   Auto Components India, "Chakan fights for supremacy"
 * - PIB / DPIIT releases on the PLI Scheme for White Goods (ACs and LED
 *   lights), approved April 2021, aimed at building a domestic component
 *   ecosystem (pib.gov.in)
 * - IEC 60335-1 (household appliance safety; glow-wire for unattended
 *   appliances), IEC 60695-2-12/-13 (glow-wire tests), IEC 60112 (CTI)
 * - Supplier application literature: BASF Ultramid / Ultradur, Covestro
 *   Bayblend, Envalior and SABIC automotive and E&E market pages
 */
import { Car, CircuitBoard, House, Tractor, WashingMachine } from "lucide-react"

import type { Industry } from "@/lib/types"

export const industries: Industry[] = [
  {
    slug: "automotive",
    name: "Automotive",
    icon: Car,
    tagline: "Interior, exterior and under-bonnet compounds from the Chakan auto belt",
    summary:
      "PP, TPO, glass-filled PP, nylon, PBT and PC/ABS compounds for Tier-1 and Tier-2 moulders supplying passenger cars, commercial vehicles and two-wheelers. We are based in Chakan, close to the OEM plants and their supplier base.",
    overview: [
      "Our plant sits in the Chakan–Talegaon belt near Pune, one of India's largest automotive clusters, alongside vehicle plants and a dense network of Tier-1, Tier-2 and Tier-3 suppliers. For moulders in the cluster, that means short transit times, faster trial material and technical support close to the press when a part is being validated.",
      "Vehicle programmes push plastics in two directions at once. Weight targets and EV battery packaging call for lighter, stiffer parts, which moves metal and heavier resins to talc-filled PP, glass-filled PP and glass-reinforced nylon. At the same time, interior quality expectations demand low-gloss, scratch-resistant, colour-stable trims that pass heat-ageing and odour tests.",
      "We formulate to your OEM material specification or benchmark an approved grade, then support trials, the sample submissions your customer requires and lot-to-lot consistency with a batch test report on every delivery. We hold ISO 9001:2015 certification, and IATF 16949 certification is in progress.",
    ],
    challenges: [
      {
        title: "Lightweighting without losing stiffness",
        description:
          "Thinner walls and metal replacement need compounds with higher modulus per unit weight, such as talc-filled PP, coupled GF-PP and PA GF.",
      },
      {
        title: "Interior appearance and durability",
        description:
          "Trims must keep colour, low gloss and scratch resistance through sunlight and high cabin temperatures, with consistent colour between lots and suppliers.",
      },
      {
        title: "Under-bonnet heat and fluids",
        description:
          "Engine-bay parts see continuous heat, oils, fuels and glycol coolant, which calls for heat- and hydrolysis-stabilised polyamides.",
      },
      {
        title: "Localising imported grades",
        description:
          "Replacing imported or global-platform grades with a local compound requires careful benchmarking and validation against the OEM specification.",
      },
    ],
    applications: [
      {
        area: "Interior",
        parts: ["Door trim panels", "Instrument-panel carriers and retainers", "Centre consoles", "Pillar trims", "Air vents"],
      },
      {
        area: "Exterior",
        parts: ["Bumper fascias", "Wheel-arch liners", "Side cladding", "Radiator grilles", "Mirror housings and brackets"],
      },
      {
        area: "Under-bonnet",
        parts: ["Engine covers", "Radiator end tanks", "Fan shrouds", "Air-intake components", "Brake-fluid reservoirs"],
      },
      {
        area: "Structure and EV",
        parts: ["Front-end module carriers", "Battery trays and boxes", "Seat structures", "Connector and sensor housings"],
      },
    ],
    products: ["pp-compounds", "glass-filled-polypropylene", "nylon-pa6-pa66", "pbt", "pc-abs", "abs-compounds"],
    image: {
      src: "/images/industries/automotive.webp",
      alt: "Robotic car-body assembly line in an automotive plant",
    },
  },
  {
    slug: "electrical-electronics",
    name: "Electrical & Electronics",
    icon: CircuitBoard,
    tagline: "Flame-retardant, tracking-resistant compounds for live parts",
    summary:
      "Flame-retardant nylon, PBT, PC/ABS, ABS and PP compounds for switchgear, wiring devices, connectors, meters and power electronics, formulated around flammability, glow-wire and tracking requirements.",
    overview: [
      "Electrical parts are judged on what happens when something goes wrong. A housing that holds a live contact must resist ignition from an overheated connection, resist tracking across a contaminated surface, and keep its shape near hot components. These requirements come from end-product standards for switches, sockets, circuit breakers and appliances, and they determine which compound you can use.",
      "We formulate flame-retardant PA6, PA66, PBT, PC/ABS, ABS and PP with UL 94, glow-wire and CTI targets in mind, and balance them against flow, colour and mechanical properties. A grade that passes flammability tests but cracks at a screw boss or fades in colour is not a solution, so we test the whole package.",
      "Indian demand for wiring devices, energy meters, inverters, UPS systems and EV chargers continues to grow, and many of these products must be certified to BIS standards. We support your approval testing with samples, a batch test report on each lot, and TDS and SDS on request.",
    ],
    challenges: [
      {
        title: "Flammability at thin walls",
        description:
          "Compact housings need V-0 performance at the thickness you actually mould, not just on a thick test bar.",
      },
      {
        title: "Glow-wire and tracking",
        description:
          "Parts that support current-carrying connections often need glow-wire and CTI performance as well as a UL 94 rating.",
      },
      {
        title: "Dimensional precision",
        description:
          "Connector pins, terminal blocks and snap fits need low, predictable shrinkage and low moisture uptake.",
      },
      {
        title: "Colour and appearance on visible parts",
        description:
          "Switch plates and meter covers must match a colour standard and stay white or light-coloured despite FR additives and heat.",
      },
    ],
    applications: [
      {
        area: "Switchgear and protection",
        parts: ["MCB and RCCB housings", "Contactor and relay parts", "Distribution-box components", "Terminal blocks"],
      },
      {
        area: "Wiring devices",
        parts: ["Modular switch plates", "Socket bodies", "Plug tops", "Cable-management parts"],
      },
      {
        area: "Connectors and components",
        parts: ["Electrical connectors", "Coil bobbins", "Lamp sockets and holders", "Sensor housings"],
      },
      {
        area: "Power electronics and meters",
        parts: ["Energy-meter housings", "UPS and inverter enclosures", "Chargers and adapters", "EV charger housings"],
      },
    ],
    products: ["nylon-pa6-pa66", "pbt", "pc-abs", "abs-compounds", "pp-compounds"],
    image: {
      src: "/images/industries/electrical-electronics.webp",
      alt: "Printed circuit board with connectors and electronic components",
    },
  },
  {
    slug: "home-appliances",
    name: "Home Appliances",
    icon: WashingMachine,
    tagline: "Compounds for washers, refrigerators, air conditioners and coolers",
    summary:
      "Filled PP, glass-filled PP, ABS, PC/ABS and flame-retardant engineering compounds for white goods and small appliances, colour-matched and tuned for large, thin-walled mouldings.",
    overview: [
      "Appliance makers in India are localising more of their component supply, supported in part by the Production-Linked Incentive scheme for air conditioners and LED lights, which aims to build a domestic component ecosystem. For moulders, that means more parts made locally and more pressure on cost, consistency and colour.",
      "Appliance plastics work hard. Washing-machine tubs must resist hot water and detergent while spinning at high speed. Air-conditioner fans and cross-flow blowers need stiffness and balance. Refrigerator liners and trims need gloss, colour stability and resistance to food oils. Parts near heaters, motors and PCBs must meet appliance flammability and glow-wire requirements.",
      "We supply talc-filled and glass-filled PP for structures and tubs, ABS and PC/ABS for visible fascias and housings, and flame-retardant grades for parts near live components. Colour is matched in the compound so that parts from different moulders on the same line match each other.",
    ],
    challenges: [
      {
        title: "Large, flat, thin-walled parts",
        description:
          "Long flow lengths and wide panels need high-flow, low-warp compounds that fill without sink or distortion.",
      },
      {
        title: "Hot water and detergents",
        description:
          "Tubs, drums and dishwasher parts need heat-stabilised PP or GF-PP that resists creep and chemical attack over years of service.",
      },
      {
        title: "Colour consistency across suppliers",
        description:
          "Visible parts from several moulders must match each other under showroom lighting.",
      },
      {
        title: "Safety near heat and live parts",
        description:
          "Parts near heaters, motors and PCBs may need glow-wire and flammability performance under appliance safety standards.",
      },
    ],
    applications: [
      {
        area: "Washing machines and dishwashers",
        parts: ["Outer tubs", "Drum supports", "Control panels", "Detergent dispensers", "Base frames"],
      },
      {
        area: "Refrigeration",
        parts: ["Door liners and trims", "Crisper trays", "Compressor-area covers", "Fan housings"],
      },
      {
        area: "Air conditioning and cooling",
        parts: ["Indoor-unit grilles and front panels", "Cross-flow fans", "Outdoor-unit fan blades", "Air-cooler bodies and tanks"],
      },
      {
        area: "Small appliances",
        parts: ["Mixer-grinder bodies", "Iron and kettle parts", "Vacuum-cleaner housings", "Ceiling-fan components"],
      },
    ],
    products: ["pp-compounds", "glass-filled-polypropylene", "abs-compounds", "pc-abs", "nylon-pa6-pa66", "pbt"],
    image: {
      src: "/images/industries/home-appliances.webp",
      alt: "Refrigerators on a home-appliance production line",
    },
  },
  {
    slug: "consumer-household",
    name: "Consumer & Household",
    icon: House,
    tagline: "Tough, colourful compounds for everyday products",
    summary:
      "PP, ABS, PC/ABS and nylon compounds for furniture, storage, kitchenware, luggage and personal products, where cost, colour and durability decide what sells.",
    overview: [
      "Household products compete on look, feel and price. The material must fill fast in multi-cavity tools, hold a bright, consistent colour from lot to lot, and survive being dropped, stacked, washed and left in the sun for years.",
      "We compound impact copolymer and mineral-filled PP for furniture, storage and kitchenware, ABS and PC/ABS for glossy housings and luggage shells, and impact-modified nylon for clips, hinges and parts that flex. UV stabilisation can be added for products used outdoors.",
      "Colour is often the commercial deciding factor. We match to your chip or reference sample and hold the approved plaque as the standard for every later lot, so that a reorder six months later looks the same on the shelf.",
    ],
    challenges: [
      {
        title: "Cost per part",
        description:
          "Fillers and high-flow grades reduce material cost and cycle time without making parts brittle.",
      },
      {
        title: "Colour on the shelf",
        description:
          "Bright and pastel colours must match across lots and product lines.",
      },
      {
        title: "Drop and stacking loads",
        description:
          "Chairs, crates and containers need stiffness for stacking and impact strength for drops, including in cold storage.",
      },
    ],
    applications: [
      {
        area: "Furniture and storage",
        parts: ["Moulded chairs and tables", "Storage containers", "Crates and bins", "Drawer systems"],
      },
      {
        area: "Kitchen and home",
        parts: ["Kitchenware", "Water-purifier housings", "Bathroom fittings", "Buckets and mugs"],
      },
      {
        area: "Personal and lifestyle",
        parts: ["Luggage shells", "Helmet shells", "Toys", "Personal-care appliance housings"],
      },
    ],
    products: ["pp-compounds", "abs-compounds", "pc-abs", "nylon-pa6-pa66"],
    image: {
      src: "/images/industries/consumer-household.webp",
      alt: "Colourful moulded plastic buckets, brooms and household products",
    },
  },
  {
    slug: "agriculture-infrastructure",
    name: "Agriculture & Infrastructure",
    icon: Tractor,
    tagline: "UV-stable, chemical-resistant compounds for outdoor duty",
    summary:
      "UV-stabilised PP, glass-filled PP and nylon compounds for sprayers, irrigation, pumps and outdoor equipment that face sun, dust, water and agrochemicals.",
    overview: [
      "Agricultural and infrastructure parts live outdoors in some of the harshest conditions for plastics: strong sunlight, high summer temperatures, monsoon humidity, dust, fertilisers and agrochemicals. Without the right stabilisation, PP chalks, fades and becomes brittle within a few seasons.",
      "We compound UV-stabilised and pigmented PP for tanks, housings and fittings, glass-filled PP for pump bodies and structural parts, and glass-reinforced nylon for parts that need higher strength and heat resistance, such as impellers, gears and brackets on tractors and implements.",
      "Many products in this segment are price-sensitive and made by mid-sized moulders. We work with you to choose the lowest-cost formulation that meets the service life you need, and we will be clear about where a cheaper grade would put durability at risk.",
    ],
    challenges: [
      {
        title: "UV and weathering",
        description:
          "Outdoor parts need UV stabilisation and pigmentation matched to the expected service life and exposure.",
      },
      {
        title: "Agrochemical and water resistance",
        description:
          "Sprayer tanks, nozzles and fittings must resist fertilisers, pesticides and continuous water contact.",
      },
      {
        title: "Mechanical load in the field",
        description:
          "Pump bodies, brackets and impellers need stiffness and fatigue resistance under vibration and pressure.",
      },
    ],
    applications: [
      {
        area: "Spraying and irrigation",
        parts: ["Knapsack-sprayer tanks", "Sprayer pump parts", "Drip and sprinkler fittings", "Valve bodies"],
      },
      {
        area: "Pumps and water handling",
        parts: ["Pump housings", "Impellers", "Filter housings", "Water-tank fittings"],
      },
      {
        area: "Farm equipment and outdoor infrastructure",
        parts: ["Tractor interior and exterior trims", "Fan and blower parts", "Cable-management components", "Outdoor enclosures"],
      },
    ],
    products: ["pp-compounds", "glass-filled-polypropylene", "nylon-pa6-pa66"],
    image: {
      src: "/images/industries/agriculture-infrastructure.webp",
      alt: "Young crops in a field with drip-irrigation lines",
    },
  },
]
