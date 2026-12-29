import greenTruckImg from "../assets/images/trucks/green-truck.webp";
import blueTruckImg from "../assets/images/trucks/blue-truck.webp";
import redTruckImg from "../assets/images/trucks/red-truck.webp";
import blackTruckImg from "../assets/images/trucks/black-truck.webp";

import wetOutputImg from "../assets/images/outputs/wet-output.webp";
import dryOutputImg from "../assets/images/outputs/dry-output.webp";
import sanitaryOutputImg from "../assets/images/outputs/sanitary-output.webp";
import generalOutputImg from "../assets/images/outputs/general-output.webp";

export const MRF_OVERVIEW_STEPS = [
  "Waste Collection",
  "Truck Arrival",
  "Waste Receiving",
  "Primary Screening",
  "Mechanical Sorting",
  "Material Separation",
  "Resource Recovery",
  "Recovered Output",
];

export const WASTE_PROCESS_STREAMS = [
  {
    id: "wet",
    shortLabel: "Wet",
    name: "Wet / Organic Waste",
    bayLabel: "Bay 01 · Green Organic Dock",
    accentColor: "#16a34a",
    softBg: "rgba(22, 163, 74, 0.11)",
    truckImage: greenTruckImg,
    truckAlt: "pREcure green wet waste collection truck arriving at Bay 01",
    facilityHighlight:
      "Dedicated organic receiving hopper, rotary trommel screening, and moisture-controlled composting & anaerobic digestion bays.",
    bayPosition: { x: 18, y: 55 },
    flowPath: [
      [18, 55],
      [25, 44],
      [34, 34],
      [42, 27],
      [56, 28],
      [47, 43],
    ],
    conveyorLabel: "Organic Screening & Compost Transfer Line",
    stages: [
      {
        id: "wet-receiving",
        stepNumber: "01",
        name: "Organic Waste Receiving",
        shortName: "Receiving",
        description:
          "Segregated food and garden waste unloads at Bay 01 into a dedicated moisture-sealed intake hopper.",
        input: "Segregated kitchen scraps & yard organics",
        output: "Controlled organic feedstock",
        position: { x: 20, y: 47 },
      },
      {
        id: "wet-screening",
        stepNumber: "02",
        name: "Trommel Screening",
        shortName: "Screening",
        description:
          "A rotating green trommel drum separates oversized non-compostable contaminants from fine organic matter.",
        input: "Raw mixed organic load",
        output: "Screened biodegradable fraction",
        position: { x: 34, y: 34 },
      },
      {
        id: "wet-conveyor",
        stepNumber: "03",
        name: "Shredding & Transfer Conveyor",
        shortName: "Conditioning",
        description:
          "Shredded organics travel along covered conveyors to balance particle size and aeration before biological processing.",
        input: "Screened organic matter",
        output: "Uniform compostable blend",
        position: { x: 42, y: 27 },
      },
      {
        id: "wet-digestion",
        stepNumber: "04",
        name: "Composting & Biogas Pathways",
        shortName: "Biological Processing",
        description:
          "Organic material enters controlled windrow composting or anaerobic digestion pathways based on facility configuration.",
        input: "Conditioned organic blend",
        output: "Stabilized compost & captured biogas",
        position: { x: 56, y: 28 },
      },
      {
        id: "wet-recovery",
        stepNumber: "05",
        name: "Organic Recovery Staging",
        shortName: "Output Staging",
        description:
          "Cured compost is screened and staged in green recovery containers ready for soil and landscaping reuse.",
        input: "Stabilized organic humus",
        output: "Soil-enriching compost output",
        position: { x: 47, y: 43 },
      },
    ],
    output: {
      badge: "Organic Recovery Pathway",
      title: "Nutrient-Rich Compost & Biogas Potential",
      summary:
        "Clean source-separated organics support natural soil conditioning and enclosed anaerobic energy recovery without contaminating dry recyclables.",
      tags: ["Soil Compost", "Biogas Feedstock", "Landfill Diversion"],
      image: wetOutputImg,
      imageAlt: "Young green seedling thriving in finished organic compost soil",
    },
  },
  {
    id: "dry",
    shortLabel: "Dry",
    name: "Dry / Recyclable Waste",
    bayLabel: "Bay 02 · Blue Recovery Dock",
    accentColor: "#0284c7",
    softBg: "rgba(2, 132, 199, 0.11)",
    truckImage: blueTruckImg,
    truckAlt: "pREcure blue dry waste collection truck arriving at Bay 02",
    facilityHighlight:
      "Multi-stage dry material recovery line with primary screening, manual quality sorting, magnetic & optical separation, and hydraulic baling.",
    bayPosition: { x: 24, y: 61 },
    flowPath: [
      [24, 61],
      [38, 55],
      [49, 53],
      [58, 49],
      [65, 53],
      [72, 63],
    ],
    conveyorLabel: "Elevated MRF Sorting & Separation Line",
    stages: [
      {
        id: "dry-receiving",
        stepNumber: "01",
        name: "Dry Material Receiving",
        shortName: "Receiving",
        description:
          "Dry plastics, paper, cardboard, and metals arrive at Bay 02 to keep fibers clean and free from organic moisture.",
        input: "Dry household & office recyclables",
        output: "Dry MRF intake stream",
        position: { x: 27, y: 53 },
      },
      {
        id: "dry-screening",
        stepNumber: "02",
        name: "Primary Screening & Incline Feed",
        shortName: "Primary Screening",
        description:
          "Incline conveyors meter materials evenly while primary screens separate fines from rigid containers and cardboard.",
        input: "Mixed dry recyclables",
        output: "Sized material stream",
        position: { x: 49, y: 53 },
      },
      {
        id: "dry-sorting",
        stepNumber: "03",
        name: "Mechanical & Quality Sorting",
        shortName: "Mechanical Sorting",
        description:
          "Elevated sorting belts allow trained operators and mechanical dividers to route paper, cartons, and rigid plastics cleanly.",
        input: "Sized recyclable stream",
        output: "Pre-graded fiber & plastic streams",
        position: { x: 58, y: 49 },
      },
      {
        id: "dry-separation",
        stepNumber: "04",
        name: "Magnetic & Optical Separation",
        shortName: "Material Separation",
        description:
          "Overhead magnets pull ferrous metals while optical sensors assist in separating polymers by resin type.",
        input: "Sorted plastics & mixed metals",
        output: "Pure single-material fractions",
        position: { x: 65, y: 53 },
      },
      {
        id: "dry-baling",
        stepNumber: "05",
        name: "Baling & Resource Recovery",
        shortName: "Resource Recovery",
        description:
          "Recovered fractions are compressed into dense bales and stacked for verified recycling partners.",
        input: "Separated paper, plastic & metal",
        output: "Baled recyclable feedstock",
        position: { x: 72, y: 63 },
      },
    ],
    output: {
      badge: "Material Recovery Output",
      title: "Sorted Paper, Plastic & Metal Bales",
      summary:
        "Separated dry materials retain higher material integrity when kept free of food moisture, enabling cleaner secondary manufacturing.",
      tags: ["Baled Cardboard & Paper", "Sorted Polymers", "Recovered Metals"],
      image: dryOutputImg,
      imageAlt: "Compressed bales of sorted recyclable cardboard ready for processing",
    },
  },
  {
    id: "sanitary",
    shortLabel: "Sanitary",
    name: "Sanitary Waste",
    bayLabel: "Bay 03 · Red Isolated Treatment Dock",
    accentColor: "#dc2626",
    softBg: "rgba(220, 38, 38, 0.11)",
    truckImage: redTruckImg,
    truckAlt: "pREcure red sanitary waste collection truck arriving at Bay 03",
    facilityHighlight:
      "Fully enclosed, walled treatment wing isolated from dry recycling lines for safe segregation, authorised sterilization, and compliant containment.",
    bayPosition: { x: 31, y: 67 },
    flowPath: [
      [31, 67],
      [48, 53],
      [65, 35],
      [71, 33],
      [77, 38],
      [72, 46],
    ],
    conveyorLabel: "Isolated Sealed Transfer & Treatment Loop",
    stages: [
      {
        id: "sanitary-receiving",
        stepNumber: "01",
        name: "Segregated Sanitary Receiving",
        shortName: "Safe Receiving",
        description:
          "Sealed sanitary loads unload at dedicated Bay 03, strictly bypassed away from open recyclable sorting conveyors.",
        input: "Wrapped personal hygiene & bio-care bags",
        output: "Isolated sealed intake",
        position: { x: 34, y: 60 },
      },
      {
        id: "sanitary-intake",
        stepNumber: "02",
        name: "Enclosed Transfer Intake",
        shortName: "Sealed Intake",
        description:
          "Loads enter a walled red containment room designed to prevent manual contact and protect facility staff.",
        input: "Sealed sanitary collection pouches",
        output: "Contained treatment feed",
        position: { x: 65, y: 35 },
      },
      {
        id: "sanitary-treatment",
        stepNumber: "03",
        name: "Authorised Sterilization Unit",
        shortName: "Authorised Treatment",
        description:
          "Dedicated treatment equipment applies controlled thermal or autoclave sterilization in accordance with applicable safety standards.",
        input: "Contained sanitary waste",
        output: "Sterilized, neutralized residue",
        position: { x: 71, y: 33 },
      },
      {
        id: "sanitary-filtration",
        stepNumber: "04",
        name: "Enclosed Air & Odor Control",
        shortName: "Safety Filtration",
        description:
          "Overhead ducting and filtration maintain enclosed environmental control throughout the treatment cycle.",
        input: "Process exhaust air",
        output: "Filtered compliant airflow",
        position: { x: 77, y: 38 },
      },
      {
        id: "sanitary-containment",
        stepNumber: "05",
        name: "Compliant Residue Containment",
        shortName: "Safe Handling",
        description:
          "Treated inert residue is sealed in dedicated red containers for authorised final disposal pathways.",
        input: "Treated non-infectious residue",
        output: "Sealed safe disposal batch",
        position: { x: 72, y: 46 },
      },
    ],
    output: {
      badge: "Authorised Safe Handling",
      title: "Sterilized Inert Residue & Zero Cross-Contamination",
      summary:
        "Keeping sanitary waste completely isolated from dry MRF lines protects sanitation workers and preserves recyclable stream purity.",
      tags: ["Isolated Wing", "Authorised Treatment", "Worker Safety"],
      image: sanitaryOutputImg,
      imageAlt: "Modern controlled environmental treatment facility monitoring safe output",
    },
  },
  {
    id: "general",
    shortLabel: "General",
    name: "General / Special Care Waste",
    bayLabel: "Bay 04 · Charcoal Residual Dock",
    accentColor: "#1f2937",
    softBg: "rgba(31, 41, 55, 0.1)",
    truckImage: blackTruckImg,
    truckAlt: "pREcure black general waste collection truck arriving at Bay 04",
    facilityHighlight:
      "Dedicated residual receiving, mechanical screening drum, special-care inspection, and controlled disposal staging.",
    bayPosition: { x: 38, y: 73 },
    flowPath: [
      [38, 73],
      [63, 66],
      [88, 52],
      [81, 50],
      [85, 57],
      [81, 62],
    ],
    conveyorLabel: "Residual Screening & Special-Care Line",
    stages: [
      {
        id: "general-receiving",
        stepNumber: "01",
        name: "Residual Waste Receiving",
        shortName: "Receiving",
        description:
          "Non-recyclable and special-care household items arrive at Bay 04 separately from organics and clean recyclables.",
        input: "Residual & wrapped fragile waste",
        output: "Controlled residual load",
        position: { x: 41, y: 66 },
      },
      {
        id: "general-hopper",
        stepNumber: "02",
        name: "Residual Intake Hopper",
        shortName: "Intake Metering",
        description:
          "A heavy-duty charcoal hopper regulates residual material flow into the dedicated screening enclosure.",
        input: "Mixed residual loads",
        output: "Metered inspection stream",
        position: { x: 88, y: 52 },
      },
      {
        id: "general-screening",
        stepNumber: "03",
        name: "Mechanical Screening Drum",
        shortName: "Mechanical Screening",
        description:
          "A dedicated screening drum separates oversized items and prepares residual waste for special-care inspection.",
        input: "Metered residual waste",
        output: "Screened residual fractions",
        position: { x: 81, y: 50 },
      },
      {
        id: "general-inspection",
        stepNumber: "04",
        name: "Special-Care Segregation",
        shortName: "Special-Care Check",
        description:
          "Special-care items such as broken glass or bulbs are isolated for safe handling before final compaction.",
        input: "Screened residual stream",
        output: "Isolated special-care & residual loads",
        position: { x: 85, y: 57 },
      },
      {
        id: "general-disposal",
        stepNumber: "05",
        name: "Controlled Disposal Staging",
        shortName: "Controlled Disposal",
        description:
          "Verified non-recoverable residue is compacted into sealed bins routed to authorised containment facilities.",
        input: "Non-recoverable residual fraction",
        output: "Controlled disposal container",
        position: { x: 81, y: 62 },
      },
    ],
    output: {
      badge: "Controlled Residual Pathway",
      title: "Safe Residual Isolation & Authorised Disposal",
      summary:
        "Inspecting and isolating non-recyclable and fragile items keeps contaminants out of compost and recycling streams.",
      tags: ["Residual Screening", "Special-Care Handling", "Lined Containment"],
      image: generalOutputImg,
      imageAlt: "Engineered sanitary containment facility for controlled residual disposal",
    },
  },
];
