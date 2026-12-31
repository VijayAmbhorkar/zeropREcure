import bananaPeelImg from "../assets/images/waste/banana-peel.webp";
import plasticBottleImg from "../assets/images/waste/plastic-bottle.webp";
import sanitaryPadImg from "../assets/images/waste/sanitary-pad.webp";
import lightBulbImg from "../assets/images/waste/light-bulb.webp";
import newspaperImg from "../assets/images/waste/newspaper.webp";
import teaBagImg from "../assets/images/waste/tea-bag.webp";

/**
 * Add, remove, or update waste items here.
 * Every item specifies a `correctBin` matching one of the bin IDs in wasteBins.js:
 * "wet" | "dry" | "sanitary" | "general"
 */
export const WASTE_ITEMS = [
  {
    id: "banana-peel",
    name: "Banana Peel",
    category: "wet",
    description: "Biodegradable organic waste",
    image: bananaPeelImg,
    imageAlt: "Fresh yellow banana peel",
    correctBin: "wet",
    hint: "Think about whether food and fruit peels break down naturally into compost.",
    safetyNote: "",
  },
  {
    id: "plastic-bottle",
    name: "Plastic Bottle",
    category: "dry",
    description: "Clean recyclable PET plastic",
    image: plasticBottleImg,
    imageAlt: "Empty clear blue recyclable PET plastic water bottle",
    correctBin: "dry",
    hint: "Empty, rinsed PET bottles can be recovered and recycled cleanly.",
    safetyNote: "Tip: Empty and rinse bottles before placing them in Dry Waste.",
  },
  {
    id: "sanitary-pad",
    name: "Sanitary Pad",
    category: "sanitary",
    description: "Wrapped personal hygiene waste",
    image: sanitaryPadImg,
    imageAlt: "Folded personal sanitary hygiene pad",
    correctBin: "sanitary",
    hint: "Personal hygiene items need dedicated safe handling separate from recyclables.",
    safetyNote: "Safety: Always wrap sanitary waste securely in paper or a disposal pouch.",
  },
  {
    id: "light-bulb",
    name: "Used Light Bulb",
    category: "general",
    description: "Fragile special-care waste",
    image: lightBulbImg,
    imageAlt: "Used household light bulb",
    correctBin: "general",
    hint: "Glass bulbs cannot go into standard dry paper/plastic recycling or wet compost.",
    safetyNote: "Safety: Wrap used bulbs carefully to prevent breakage and handle glass safely.",
  },
  {
    id: "newspaper",
    name: "Newspaper",
    category: "dry",
    description: "Clean dry paper waste",
    image: newspaperImg,
    imageAlt: "Neatly folded stack of clean newspapers",
    correctBin: "dry",
    hint: "Clean, unsoiled paper keeps high value when kept dry and separate.",
    safetyNote: "",
  },
  {
    id: "tea-bag",
    name: "Tea Bag",
    category: "wet",
    description: "Organic compostable waste",
    image: teaBagImg,
    imageAlt: "Used damp paper tea bag",
    correctBin: "wet",
    hint: "Tea leaves and natural paper tea bags decompose with kitchen organics.",
    safetyNote: "Tip: Remove metallic staples if present before composting.",
  },
];

export const SORTING_FACTS = [
  "Did you know? Separating wet organic waste at home keeps dry recyclables clean, prevents landfill methane buildup, and helps recovery teams process up to 70% more material cleanly.",
];
