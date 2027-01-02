import wetBinImg from "../assets/images/bins/wet-bin.png";
import dryBinImg from "../assets/images/bins/dry-bin.png";
import sanitaryBinImg from "../assets/images/bins/sanitary-bin.png";
import generalBinImg from "../assets/images/bins/general-bin.png";

import avatar1 from "../assets/images/avatars/avatar-1.svg";
import avatar2 from "../assets/images/avatars/avatar-2.svg";
import avatar3 from "../assets/images/avatars/avatar-3.svg";
import avatar4 from "../assets/images/avatars/avatar-4.svg";
import avatar5 from "../assets/images/avatars/avatar-5.svg";
import avatar6 from "../assets/images/avatars/avatar-6.svg";

export const ROUTES = {
  HOME: "/",
  PICKUP_YOUR_WASTE: "/pickup-your-waste",
  WHERE_WASTE_GOES: "/where-waste-goes",
  ABOUT: "/about",
  EVENT_REGISTRATION: "/event-registration",
  LEGACY_WASTE_GUIDE: "/waste-guide",
};

export const DEFAULT_STREAM_ID = "wet";

export const BRAND_COLORS = {
  green: "#16a34a",
  blue: "#0284c7",
  red: "#dc2626",
  charcoal: "#1f2937",
};

export const CONTACT_INFO = {
  phone: "6355540109",
  email: "info@precure.in",
};

export const BRAND_INFO = {
  shortName: "pREcure",
  legalName: "Zero Waste India Management (MH) Pvt Ltd",
  name: "Zero Waste India Management (MH) Pvt Ltd",
  displayName: "Zero Waste India Management (MH) Pvt Ltd",
  region: "Surat, Gujarat, India",
  ctaPath: ROUTES.WHERE_WASTE_GOES,
  siteUrl:
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_SITE_URL) ||
    "https://precure.in",
  movementUrl:
    (typeof import.meta !== "undefined" && import.meta.env?.VITE_MOVEMENT_URL) ||
    "https://asup.in/",
};

export const NAV_LINKS = [
  { label: "Waste Guide", path: ROUTES.HOME, end: true },
  { label: "PickUp Your Waste", path: ROUTES.PICKUP_YOUR_WASTE, end: true },
  { label: "Where Waste Goes", path: ROUTES.WHERE_WASTE_GOES, end: true },
  { label: "Who We Are", path: ROUTES.ABOUT, end: true },
];

export const SOCIAL_LINKS = [
  {
    id: "linkedin",
    name: "LinkedIn",
    ariaLabel: "pREcure on LinkedIn",
    url: "https://www.linkedin.com/",
  },
  {
    id: "instagram",
    name: "Instagram",
    ariaLabel: "pREcure on Instagram",
    url: "https://www.instagram.com/",
  },
  {
    id: "x",
    name: "X (Twitter)",
    ariaLabel: "pREcure on X (Twitter)",
    url: "https://x.com/",
  },
  {
    id: "youtube",
    name: "YouTube",
    ariaLabel: "pREcure on YouTube",
    url: "https://www.youtube.com/",
  },
];

export const COMPANY_LOCATIONS = [
  {
    id: "surat",
    title: "Surat Operations",
    detail: "Surat, Gujarat, India",
  },
];

export const WASTE_STREAMS = [
  {
    id: "wet",
    name: "Wet Waste",
    shortLabel: "Wet",
    selectorLabel: "Green Wet",
    badge: "Green · Organic",
    footerLabel: "Green Bin — Wet & Organic Waste",
    shortDescription: "Biodegradable kitchen & organic waste",
    colorKey: "green",
    accentColor: BRAND_COLORS.green,
    softBg: "#ecfdf5",
    image: wetBinImg,
    imageWidth: 533,
    imageHeight: 944,
    imageAlt: "pREcure Green Wet Waste bin for biodegradable kitchen and organic waste",
    destination: "Composting & Biogas",
    destinationDetail:
      "Organic kitchen scraps and yard waste convert into nutrient-rich compost and clean biogas energy.",
    pickupGuidance: {
      shouldBe: [
        "Fruit & vegetable peels, cooked food leftovers",
        "Tea leaves, coffee grounds, eggshells",
        "Garden trimmings, dry leaves & wilted flowers",
      ],
      avoid: [
        "Plastic bags, multi-layer wrappers & foil",
        "Diapers, sanitary pads & pet litter",
        "Glass shards, batteries & chemical liquids",
      ],
      prepTip:
        "Drain excess liquid and place organics directly into a clean Green Bin or compostable liner before QR scan.",
    },
  },
  {
    id: "dry",
    name: "Dry Waste",
    shortLabel: "Dry",
    selectorLabel: "Blue Dry",
    badge: "Blue · Recyclable",
    footerLabel: "Blue Bin — Dry & Recyclable Waste",
    shortDescription: "Clean plastic, paper, metal & cardboard",
    colorKey: "blue",
    accentColor: BRAND_COLORS.blue,
    softBg: "#f0f9ff",
    image: dryBinImg,
    imageWidth: 864,
    imageHeight: 931,
    imageAlt: "pREcure Blue Dry Waste bin for clean recyclable paper, plastic, and metal",
    destination: "Material Recovery Facilities",
    destinationDetail:
      "Clean plastics, paper, cardboard, and metals are mechanically sorted, baled, and recycled into new feedstock.",
    pickupGuidance: {
      shouldBe: [
        "Rinsed PET bottles, rigid containers & milk cartons",
        "Clean newspapers, flattened cardboard & office paper",
        "Metal cans, clean foil & intact packaging plastics",
      ],
      avoid: [
        "Wet food-soiled paper plates or greasy pizza boxes",
        "Sanitary napkins, medical gloves & syringes",
        "Broken CFL bulbs, tube lights & ceramic shards",
      ],
      prepTip:
        "Rinse containers dry and flatten cardboard cartons so fibers stay moisture-free for MRF recovery.",
    },
  },
  {
    id: "sanitary",
    name: "Sanitary Waste",
    shortLabel: "Sanitary",
    selectorLabel: "Red Sanitary",
    badge: "Red · Sanitary",
    footerLabel: "Red Bin — Sanitary & Hygiene Waste",
    shortDescription: "Wrapped hygiene, medical & bio-care waste",
    colorKey: "red",
    accentColor: BRAND_COLORS.red,
    softBg: "#fef2f2",
    image: sanitaryBinImg,
    imageWidth: 498,
    imageHeight: 936,
    imageAlt: "pREcure Red Sanitary Waste bin for safely wrapped personal hygiene and bio-care waste",
    destination: "Authorized Safe Treatment",
    destinationDetail:
      "Wrapped hygiene and domestic bio-care waste is routed to isolated compliant sterilization units away from recyclables.",
    pickupGuidance: {
      shouldBe: [
        "Securely wrapped sanitary pads, tampons & diapers",
        "Used cotton swabs, bandages & face masks",
        "Home first-aid dressings & incontinence liners",
      ],
      avoid: [
        "Loose unwrapped hygiene products",
        "Kitchen organics or clean recyclable bottles",
        "Industrial chemicals, sharps without rigid box",
      ],
      prepTip:
        "Wrap every item firmly in newspaper or a marked disposal pouch to safeguard collection staff.",
    },
  },
  {
    id: "general",
    name: "General Waste",
    shortLabel: "General",
    selectorLabel: "Charcoal General",
    badge: "Charcoal · Special Care",
    footerLabel: "Charcoal Bin — General & Special Care",
    shortDescription: "Non-recyclable, broken glass & bulb waste",
    colorKey: "charcoal",
    accentColor: BRAND_COLORS.charcoal,
    softBg: "#f3f4f6",
    image: generalBinImg,
    imageWidth: 555,
    imageHeight: 989,
    imageAlt: "pREcure Charcoal General Waste bin for residual and special-care household items",
    destination: "Controlled Residual Handling",
    destinationDetail:
      "Non-recyclable and fragile special-care items such as broken ceramics or bulbs are screened and contained safely.",
    pickupGuidance: {
      shouldBe: [
        "Wrapped broken glass, crockery & ceramic pieces",
        "Used household light bulbs & fused LEDs (wrapped)",
        "Floor sweepings, vacuum dust & non-recyclable composites",
      ],
      avoid: [
        "Compostable kitchen scraps & wet food waste",
        "Clean dry cardboard, newspapers & PET bottles",
        "Unwrapped sanitary waste or hazardous batteries",
      ],
      prepTip:
        "Double-wrap fragile glass or bulbs in thick cardboard/paper and label clearly for safe handling.",
    },
  },
];

export const VALID_STREAM_IDS = WASTE_STREAMS.map((stream) => stream.id);

export function resolveStreamId(value) {
  if (!value) return DEFAULT_STREAM_ID;
  const normalized = String(value).trim().toLowerCase();
  return VALID_STREAM_IDS.includes(normalized) ? normalized : DEFAULT_STREAM_ID;
}

export function getStreamById(streamId) {
  const resolvedId = resolveStreamId(streamId);
  return (
    WASTE_STREAMS.find((stream) => stream.id === resolvedId) || WASTE_STREAMS[0]
  );
}

export function getPickupPath(streamId, options = {}) {
  if (!streamId && !options.bwgEligible) return ROUTES.PICKUP_YOUR_WASTE;
  const params = new URLSearchParams();
  if (streamId) {
    params.set("stream", resolveStreamId(streamId));
  }
  if (options.bwgEligible) {
    params.set("bwg", "1");
  }
  const qs = params.toString();
  return qs ? `${ROUTES.PICKUP_YOUR_WASTE}?${qs}` : ROUTES.PICKUP_YOUR_WASTE;
}

export function getWhereWasteGoesPath(streamId) {
  if (!streamId) return ROUTES.WHERE_WASTE_GOES;
  const resolved = resolveStreamId(streamId);
  return `${ROUTES.WHERE_WASTE_GOES}?stream=${resolved}`;
}

export const PICKUP_QUANTITY_OPTIONS = [
  { value: "up-to-5kg", label: "Up to 5 kg (Household Bin)" },
  { value: "5-25kg", label: "5 – 25 kg (Multi-Home / Small Office)" },
  { value: "25-100kg", label: "25 – 100 kg (Society / Commercial Wing)" },
  { value: "100kg-plus", label: "100+ kg/day (Bulk Waste Generator / BWG)" },
];

export const BWG_MAIN_CATEGORIES = [
  {
    id: "institutional",
    label: "Institutional",
    subCategories: [
      "School",
      "College",
      "Hospital / Clinic",
      "University / Campus",
      "Government Office",
      "NGO / Trust Campus",
    ],
  },
  {
    id: "commercial",
    label: "Commercial",
    subCategories: [
      "Hotel / Restaurant / Banquet Hall",
      "Office Complex",
      "Industrial Unit",
      "Shopping Mall / Retail",
      "Warehouse / Logistics",
    ],
  },
  {
    id: "residential",
    label: "Residential",
    subCategories: [
      "Residential Society / RWA",
      "Individual Household",
      "Apartment Complex / Township",
      "Hostel / PG",
    ],
  },
];

export const BWG_THRESHOLDS = {
  floorAreaSqm: 20000,
  waterLitersPerDay: 40000,
  dailyWasteKg: 100,
};

export const STAKEHOLDERS_PANELS = [
  {
    id: "panel-infrastructure",
    accentColor: BRAND_COLORS.green,
    softBg: "#ecfdf5",
    items: [
      {
        id: "states",
        label: "States/UTs",
        value: 1,
        format: "standard",
        suffix: "",
        sublabel: "Gujarat",
      },
      {
        id: "zones",
        label: "Districts/Zones",
        value: 9,
        format: "standard",
        suffix: " Zones",
        sublabel: "Surat Region",
      },
      {
        id: "institutions",
        label: "Total Schools & Institutions",
        value: 1200,
        format: "compact",
        suffix: "+",
        sublabel: "Onboarded",
      },
    ],
  },
  {
    id: "panel-participation",
    accentColor: BRAND_COLORS.blue,
    softBg: "#f0f9ff",
    items: [
      {
        id: "participants",
        label: "Active Participants",
        value: 1400000,
        format: "compact",
        suffix: "+",
        sublabel: "Citizens",
      },
      {
        id: "events",
        label: "Events",
        value: 84000,
        format: "compact",
        suffix: "+",
        sublabel: "PickUp Drives",
      },
      {
        id: "pledges",
        label: "Pledges",
        value: 1100000,
        format: "compact",
        suffix: "+",
        sublabel: "Source Sorting",
      },
    ],
  },
];

export const PICKUP_STEPS = [
  {
    step: "01",
    icon: "qr-code",
    title: "Segregate & Tag",
    description:
      "Sort household or society waste into color-coded bins and affix your pREcure QR location label.",
  },
  {
    step: "02",
    icon: "upc-scan",
    title: "Doorstep QR Scan",
    description:
      "Our pREcure truck or EV two-wheeler arrives and scans each bin QR before loading.",
  },
  {
    step: "03",
    icon: "patch-check",
    title: "Verified Dispatch Proof",
    description:
      "Receive timestamped weight, stream routing, and MRF/composting manifest proof for full compliance.",
  },
];

export const ACTIVE_FACILITIES = [
  {
    id: "rdf",
    name: "Refused Derived Fuel (RDF)",
    icon: "fire",
    accentColor: BRAND_COLORS.blue,
    softBg: "#f0f9ff",
    description: "High-calorific non-recyclable dry fractions processed into industrial RDF.",
  },
  {
    id: "mrf-pwmu",
    name: "MRF/PWMU/Segregation Sheds",
    icon: "building",
    accentColor: BRAND_COLORS.blue,
    softBg: "#f0f9ff",
    description: "Decentralized sorting hubs for plastics, paper, cardboard, and metal recovery.",
  },
  {
    id: "mrf-cum-rdf",
    name: "Material Recovery Facility (MRF)-cum-RDF",
    icon: "recycle",
    accentColor: BRAND_COLORS.green,
    softBg: "#ecfdf5",
    description: "Combined recyclable grading and RDF fuel recovery under one roof.",
  },
  {
    id: "cbg-biogas",
    name: "Compressed Biogas (CBG)/Biogas Plant",
    icon: "fuel",
    accentColor: BRAND_COLORS.green,
    softBg: "#ecfdf5",
    description: "Anaerobic digestion converting wet kitchen organics into clean bio-CNG.",
  },
  {
    id: "compost",
    name: "Compost Facility",
    icon: "leaf",
    accentColor: BRAND_COLORS.green,
    softBg: "#ecfdf5",
    description: "Aerobic windrow composting turning organic discards into soil conditioner.",
  },
  {
    id: "iswm",
    name: "Integrated Solid Waste Management Facility",
    icon: "layers",
    accentColor: BRAND_COLORS.blue,
    softBg: "#f0f9ff",
    description: "Multi-stream sorting, organic treatment, and compliant material staging.",
  },
  {
    id: "co-processing",
    name: "Co-Processing Facility",
    icon: "gear",
    accentColor: BRAND_COLORS.charcoal,
    softBg: "#f3f4f6",
    description: "Thermal energy recovery of residual non-recyclable fractions in cement kilns.",
  },
  {
    id: "cbwtf",
    name: "Common Biomedical Waste Processing Facility",
    icon: "hospital",
    accentColor: BRAND_COLORS.red,
    softBg: "#fef2f2",
    description: "Isolated sterilization and authorized treatment for sanitary and bio-care waste.",
  },
  {
    id: "collection-agency",
    name: "Waste Collection Agency",
    icon: "truck",
    accentColor: BRAND_COLORS.charcoal,
    softBg: "#f3f4f6",
    description: "QR-tracked doorstep collection fleet covering societies, schools, and BWGs.",
  },
];

export const EVENT_REGISTRATION_CONFIG = {
  noticeTitle: "100+ GATHERING NOTICE",
  noticeText:
    "As per SWM Rules & Local Authority Guidelines, any event, gathering, or function with more than 100 persons at any unlicensed venue must intimate the waste management body at least 03 working days in advance. Organisers must ensure source segregation into designated streams and hand over segregated waste to pREcure authorized collectors.",
  eventCategories: [
    "Exhibition",
    "Fair",
    "Awareness Programme",
    "Sports Event",
    "Conference",
    "Cultural / Religious Festival",
    "Wedding / Social Gathering",
    "Others",
  ],
  applicantTypes: [
    "Individual",
    "Company / Corporate",
    "Residential Society / RWA",
    "School / Institution",
    "Event Management Agency",
    "Government / NGO",
  ],
  undertakingText:
    "I hereby declare that all information provided is accurate, source segregation will be maintained across all selected streams, and segregated waste will be handed over to authorized pREcure collection teams.",
};

export const COMMUNITY_TESTIMONIALS = [
  {
    id: "test-1",
    quote:
      "Switching to pREcure's 4-bin QR pickup solved our 240-flat society's morning collection delays and gave our committee clear monthly diversion proof.",
    author: "Anjali Deshmukh",
    role: "Secretary, Vesu Greens Society",
    city: "Surat, Gujarat",
    streamTag: "Wet & Dry BWG Route",
    avatar: avatar1,
    rating: 5,
  },
  {
    id: "test-2",
    quote:
      "Their collectors scan every QR tag right at the gate and keep sanitary waste completely isolated from dry recyclables. Residents finally trust where each bin goes.",
    author: "Rohan Kulkarni",
    role: "Facility Manager, Meridian Tech Park",
    city: "Surat, Gujarat",
    streamTag: "4-Stream QR Manifest",
    avatar: avatar2,
    rating: 5,
  },
  {
    id: "test-3",
    quote:
      "Checking our BWG eligibility took less than a minute, and the electric two-wheeler team navigates our narrow lane cleanly every morning.",
    author: "Meenakshi Joshi",
    role: "Resident Coordinator, Adajan",
    city: "Surat, Gujarat",
    streamTag: "Doorstep EV PickUp",
    avatar: avatar3,
    rating: 5,
  },
  {
    id: "test-4",
    quote:
      "For our annual college fest in Piplod, registering our event waste streams took minutes and pREcure stationed clearly color-coded bins across the campus.",
    author: "Karan Patel",
    role: "Operations Head, Surat Engineering Campus",
    city: "Surat, Gujarat",
    streamTag: "Event Waste Compliance",
    avatar: avatar4,
    rating: 5,
  },
  {
    id: "test-5",
    quote:
      "Zero cross-contamination between wet food scraps and clean cardboard means our commercial complex recovers almost 80% of daily dry waste cleanly.",
    author: "Neha Shah",
    role: "Admin Lead, Ring Road Trade Hub",
    city: "Surat, Gujarat",
    streamTag: "Blue Dry Recovery",
    avatar: avatar5,
    rating: 5,
  },
  {
    id: "test-6",
    quote:
      "Our diagnostic center relies on pREcure's red sanitary isolation route for predictable, documented disposal without mixing general waste.",
    author: "Darshan Mehta",
    role: "Clinic Administrator, Athwa Lines",
    city: "Surat, Gujarat",
    streamTag: "Red Sanitary Handling",
    avatar: avatar6,
    rating: 5,
  },
];
