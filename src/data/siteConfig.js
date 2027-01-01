import wetBinImg from "../assets/images/bins/wet-bin.png";
import dryBinImg from "../assets/images/bins/dry-bin.png";
import sanitaryBinImg from "../assets/images/bins/sanitary-bin.png";
import generalBinImg from "../assets/images/bins/general-bin.png";

export const ROUTES = {
  HOME: "/",
  PICKUP_YOUR_WASTE: "/pickup-your-waste",
  WHERE_WASTE_GOES: "/where-waste-goes",
  ABOUT: "/about",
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

export const PICKUP_SLOT_OPTIONS = [
  { value: "morning", label: "Morning (7:00 AM – 10:00 AM)" },
  { value: "midday", label: "Midday (10:30 AM – 1:30 PM)" },
  { value: "afternoon", label: "Afternoon (2:00 PM – 5:00 PM)" },
];

export const BWG_THRESHOLDS = {
  floorAreaSqm: 20000,
  waterLitersPerDay: 40000,
  dailyWasteKg: 100,
};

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
      "Our pREcure truck or EV two-wheeler arrives in your chosen slot and scans each bin QR before loading.",
  },
  {
    step: "03",
    icon: "patch-check",
    title: "Verified Dispatch Proof",
    description:
      "Receive timestamped weight, stream routing, and MRF/composting manifest proof for full compliance.",
  },
];

export const DISPATCH_PROOFS = [
  {
    id: "dp-surat-wet",
    batchCode: "QR-SU-4092",
    streamId: "wet",
    streamLabel: "Green Wet Waste",
    accentColor: BRAND_COLORS.green,
    society: "Surat Residential Society",
    weight: "148 kg",
    vehicle: "EV-2W + Mini Tipper 01",
    destination: "Aerobic Composting & Biogas Bay 01",
    timestamp: "08:14 AM · QR Verified",
  },
  {
    id: "dp-surat-dry",
    batchCode: "QR-SU-8831",
    streamId: "dry",
    streamLabel: "Blue Dry Recyclables",
    accentColor: BRAND_COLORS.blue,
    society: "Surat Commercial Campus",
    weight: "92 kg",
    vehicle: "pREcure Blue MRF Van 02",
    destination: "Material Recovery Facility Bay 02",
    timestamp: "11:05 AM · QR Verified",
  },
  {
    id: "dp-surat-sanitary",
    batchCode: "QR-SU-2174",
    streamId: "sanitary",
    streamLabel: "Red Sanitary & Charcoal Care",
    accentColor: BRAND_COLORS.red,
    society: "Surat Healthcare Campus",
    weight: "34 kg",
    vehicle: "Isolated Red Route 03",
    destination: "Authorized Safe Treatment Wing",
    timestamp: "02:40 PM · QR Verified",
  },
];

export const COMMUNITY_TESTIMONIALS = [
  {
    id: "test-1",
    quote:
      "Switching to pREcure's 4-bin QR pickup solved our 240-flat society's morning collection delays and gave our committee clear monthly diversion proof.",
    author: "Anjali Deshmukh",
    role: "Secretary, Vesu Greens Society",
    city: "Surat, Gujarat",
    streamTag: "Wet & Dry BWG Route",
  },
  {
    id: "test-2",
    quote:
      "Their collectors scan every QR tag right at the gate and keep sanitary waste completely isolated from dry recyclables. Residents finally trust where each bin goes.",
    author: "Rohan Kulkarni",
    role: "Facility Manager, Meridian Tech Park",
    city: "Surat, Gujarat",
    streamTag: "4-Stream QR Manifest",
  },
  {
    id: "test-3",
    quote:
      "Checking our BWG eligibility took less than a minute, and the electric two-wheeler team navigates our narrow lane cleanly every morning.",
    author: "Meenakshi Joshi",
    role: "Resident Coordinator, Adajan",
    city: "Surat, Gujarat",
    streamTag: "Doorstep EV PickUp",
  },
];
