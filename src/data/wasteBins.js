import wetBinImg from "../assets/images/bins/wet-bin.png";
import dryBinImg from "../assets/images/bins/dry-bin.png";
import sanitaryBinImg from "../assets/images/bins/sanitary-bin.png";
import generalBinImg from "../assets/images/bins/general-bin.png";

export const WASTE_BINS = [
  {
    id: "wet",
    name: "Wet Waste",
    badge: "Green · Organic",
    shortDescription: "Biodegradable kitchen & organic waste",
    colorKey: "green",
    accentColor: "#16a34a",
    softBg: "rgba(22, 163, 74, 0.1)",
    image: wetBinImg,
    imageAlt: "pREcure Green Wet Waste bin for biodegradable and organic waste",
  },
  {
    id: "dry",
    name: "Dry Waste",
    badge: "Blue · Recyclable",
    shortDescription: "Clean plastic, paper, metal & cardboard",
    colorKey: "blue",
    accentColor: "#0284c7",
    softBg: "rgba(2, 132, 199, 0.1)",
    image: dryBinImg,
    imageAlt: "pREcure Blue Dry Waste bin for recyclable waste",
  },
  {
    id: "sanitary",
    name: "Sanitary Waste",
    badge: "Red · Sanitary",
    shortDescription: "Wrapped hygiene, medical & bio-care waste",
    colorKey: "red",
    accentColor: "#dc2626",
    softBg: "rgba(220, 38, 38, 0.1)",
    image: sanitaryBinImg,
    imageAlt: "pREcure Red Sanitary Waste bin for hazardous and hygiene waste",
  },
  {
    id: "general",
    name: "Special Care Waste",
    badge: "Black · Special Care",
    shortDescription: "Non-recyclable, broken glass & bulb waste",
    colorKey: "black",
    accentColor: "#111827",
    softBg: "rgba(17, 24, 39, 0.08)",
    image: generalBinImg,
    imageAlt: "pREcure Black General Waste bin for special care and residual waste",
  },
];
