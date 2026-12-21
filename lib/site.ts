export const siteConfig = {
  name: "Nikkon Polymers India Pvt. Ltd.",
  shortName: "Nikkon Polymers",
  tagline: "Innovation in Plastics",
  url: "https://nikkonpolymers.com",
  description:
    "Nikkon Polymers is an ISO 9001:2015 certified polymer compounder in Chakan, Pune, manufacturing PP, glass-filled PP, ABS, PA6/PA66, PBT and PC/ABS compounds with custom colour matching for automotive, electrical, appliance and industrial moulders.",
  values: ["Quality", "Consistency", "Innovation", "Customisation", "Support"],
  contact: {
    phones: [
      { label: "Sales", display: "+91 86980 74623", href: "tel:+918698074623" },
      { label: "Office", display: "+91 89561 77841", href: "tel:+918956177841" },
    ],
    /** Office lines run sequentially from 77841 to 77844. */
    officeLinesNote: "+91 89561 77841 / 42 / 43 / 44",
    email: "sale@nikkonpolymers.com",
    whatsapp: {
      href: "https://wa.me/918698074623?text=Hello%20Nikkon%20Polymers%2C%20I%27d%20like%20to%20discuss%20a%20polymer%20compound%20requirement.",
      display: "+91 86980 74623",
    },
    hours: "Mon – Sat, 9:30 am – 6:30 pm IST",
  },
  address: {
    lines: [
      "Gat No. 959/3, Opp. Volkswagen, Near Tata DLT",
      "Talawade–Chakan Road, Nighoje, Tal. Khed",
      "Pune, Maharashtra 410501, India",
    ],
    street: "Gat No. 959/3, Opp. Volkswagen, Near Tata DLT, Nighoje",
    locality: "Chakan, Pune",
    region: "Maharashtra",
    postalCode: "410501",
    country: "IN",
    mapsHref: "https://www.google.com/maps/search/?api=1&query=Nikkon+Polymers+India+Pvt+Ltd+Nighoje+Chakan+Pune",
    mapsEmbed:
      "https://www.google.com/maps?q=Nighoje,+Chakan,+Pune,+Maharashtra+410501&output=embed",
  },
  social: {
    youtube: "https://www.youtube.com/@NikkonPolymers",
  },
  certifications: {
    iso9001: {
      standard: "ISO 9001:2015",
      certificateNo: "E20260649017",
      body: "Audittech Certification Pvt. Ltd. (IAF / EGAC accredited)",
      validUntil: "June 2029",
      scope:
        "Manufacture, supply and export of Nylon, ABS, PP, PC, PC/ABS and plastic raw materials",
    },
  },
} as const

export const mainNav = [
  { title: "Products", href: "/products" },
  { title: "Industries", href: "/industries" },
  { title: "Manufacturing", href: "/manufacturing" },
  { title: "Quality & Lab", href: "/quality" },
  { title: "About", href: "/about" },
  { title: "Media", href: "/media" },
] as const

export const footerNav = {
  company: [
    { title: "About Nikkon", href: "/about" },
    { title: "Manufacturing", href: "/manufacturing" },
    { title: "Quality & Lab", href: "/quality" },
    { title: "Media & Events", href: "/media" },
    { title: "Contact", href: "/contact" },
  ],
  support: [
    { title: "Request a sample", href: "/contact?type=sample" },
    { title: "Request a quote", href: "/contact?type=quote" },
    { title: "Technical query", href: "/contact?type=technical" },
    { title: "Material selector", href: "/products#selector" },
    { title: "FAQs", href: "/contact#faq" },
  ],
} as const
