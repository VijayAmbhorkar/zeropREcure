import GreenTruck from "../assets/images/trucks/green-truck.webp";
import BlueTruck from "../assets/images/trucks/blue-truck.webp";
import RedTruck from "../assets/images/trucks/red-truck.webp";
import BlackTruck from "../assets/images/trucks/black-truck.webp";

import WetStepFirst from "../assets/images/steps/wet-step-1.webp";
import WetStepSecond from "../assets/images/steps/wet-step-2.webp";
import WetStepThird from "../assets/images/steps/wet-step-3.webp";

import DryStepFirst from "../assets/images/steps/dry-step-1.webp";
import DryStepSecond from "../assets/images/steps/dry-step-2.webp";
import DryStepThird from "../assets/images/steps/dry-step-3.webp";

import SenitaryStepFirst from "../assets/images/steps/sanitary-step-1.webp";
import SenitaryStepSecond from "../assets/images/steps/sanitary-step-2.webp";
import SenitaryStepThird from "../assets/images/steps/sanitary-step-3.webp";

import GeneralStepFirst from "../assets/images/steps/general-step-1.webp";
import GeneralStepSecond from "../assets/images/steps/general-step-2.webp";
import GeneralStepThird from "../assets/images/steps/general-step-3.webp";

export const TRUCK_JOURNEYS = [
  {
    id: "wet",
    title: "Wet Waste",
    badgeText: "Wet Waste Journey · Composting & Biogas",
    accentColor: "#16a34a",
    softBg: "rgba(22, 163, 74, 0.1)",
    truckImage: GreenTruck,
    truckAlt:
      "Realistic pREcure green garbage collection truck for wet organic waste",
    routeSummary: "Wet Waste \u2192 Composting & Biogas",
    steps: [
      {
        stepNumber: "01",
        label: "Collection",
        caption:
          "Organic kitchen and food waste is collected from homes & offices.",
        image: WetStepFirst,
        alt: "Segregated organic kitchen scraps and vegetable peels in a green bin",
      },
      {
        stepNumber: "02",
        label: "Processing",
        caption: "It is composted naturally and routed for biogas recovery.",
        image: WetStepSecond,
        alt: "Aerobic composting and biogas organic waste processing facility",
      },
      {
        stepNumber: "03",
        label: "A Greener Future",
        caption: "Turns into nutrient-rich compost for healthy soil.",
        image: WetStepThird,
        alt: "Young green plant sprouting in rich finished organic compost soil",
      },
    ],
  },
  {
    id: "dry",
    title: "Dry Waste",
    badgeText: "Dry Waste Journey · Material Recovery & Recycling",
    accentColor: "#0284c7",
    softBg: "rgba(2, 132, 199, 0.1)",
    truckImage: BlueTruck,
    truckAlt:
      "Realistic pREcure blue garbage collection truck for dry recyclable waste",
    routeSummary: "Dry Waste \u2192 Recycling",
    steps: [
      {
        stepNumber: "01",
        label: "Segregated Collection",
        caption: "Clean plastics, paper, cardboard, and metals are kept dry.",
        image: DryStepFirst,
        alt: "Clean segregated plastic bottles, folded cardboard, and paper recyclables",
      },
      {
        stepNumber: "02",
        label: "Material Sorting",
        caption: "Recovery facilities grade and bale materials by type.",
        image: DryStepSecond,
        alt: "Material recovery facility conveyor sorting clean plastics and paper",
      },
      {
        stepNumber: "03",
        label: "Recycled Output",
        caption:
          "Sorted materials re-enter manufacturing as recycled feedstock.",
        image: DryStepThird,
        alt: "Recycled plastic pellets and baled paper ready for manufacturing",
      },
    ],
  },
  {
    id: "sanitary",
    title: "Sanitary Waste",
    badgeText: "Sanitary Waste Journey · Authorized Safe Treatment",
    accentColor: "#dc2626",
    softBg: "rgba(220, 38, 38, 0.1)",
    truckImage: RedTruck,
    truckAlt:
      "Realistic pREcure red garbage collection truck for sanitary and hygiene waste",
    routeSummary: "Sanitary Waste \u2192 Authorized Treatment",
    steps: [
      {
        stepNumber: "01",
        label: "Safe Collection",
        caption: "Wrapped hygiene waste is collected safely in sealed liners.",
        image: SenitaryStepFirst,
        alt: "Safely wrapped hygiene waste inside a red color-coded collection bin",
      },
      {
        stepNumber: "02",
        label: "Authorized Treatment",
        caption:
          "Dedicated treatment units sterilize waste under safety norms.",
        image: SenitaryStepSecond,
        alt: "Modern authorized autoclave and thermal sanitary waste treatment unit",
      },
      {
        stepNumber: "03",
        label: "Safe Containment",
        caption: "Treated inert residue is contained away from water and soil.",
        image: SenitaryStepThird,
        alt: "Compliant sanitized residue containment and environmental monitoring",
      },
    ],
  },
  {
    id: "general",
    title: "General Waste",
    badgeText: "General Waste Journey · Controlled Residual Handling",
    accentColor: "#1f2937",
    softBg: "rgba(31, 41, 55, 0.09)",
    truckImage: BlackTruck,
    truckAlt:
      "Realistic pREcure black garbage collection truck for general residual waste",
    routeSummary: "General Waste \u2192 Controlled Disposal",
    steps: [
      {
        stepNumber: "01",
        label: "Residual Collection",
        caption:
          "Non-recyclable and special-care household items are collected.",
        image: GeneralStepFirst,
        alt: "Wrapped residual general waste items inside a dark charcoal bin",
      },
      {
        stepNumber: "02",
        label: "Screening & Sorting",
        caption:
          "Facilities screen loads to isolate hazards and recoverable items.",
        image: GeneralStepSecond,
        alt: "Mechanical waste screening and sorting line for residual materials",
      },
      {
        stepNumber: "03",
        label: "Responsible Disposal",
        caption:
          "Remaining non-recoverable waste enters lined containment cells.",
        image: GeneralStepThird,
        alt: "Engineered lined sanitary containment facility with green buffer",
      },
    ],
  },
];
