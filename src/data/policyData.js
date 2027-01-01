import { BRAND_COLORS, BWG_THRESHOLDS } from "./siteConfig";

export const POLICY_COMPLIANCE_DATA = {
  eyebrow: "CPCB & MoEF&CC Alignment",
  sectionTitle: "Government Policy & Compliance",
  rulesHeading: "Solid Waste Management (SWM) Rules, 2026",
  rulesParagraphs: [
    "The Solid Waste Management Rules, 2026, notified by the Ministry of Environment, Forest and Climate Change (MoEF&CC), supersede the 2016 framework to mandate accountable, environmentally sound management of solid waste across India.",
    "The rules define statutory duties for Urban and Rural Local Bodies (ULBs/RLBs), State Pollution Control Boards and Committees (SPCBs/PCCs), Bulk Waste Generators (BWGs), and authorized processing facilities.",
  ],
  pdfCtaLabel: "Download SWM Rules PDF",
  pdfUrl: "/docs/swm-rules-sample.pdf",
  obligationsHeading: "Key obligations that shape source compliance",
  obligationsSubtitle:
    "Segregate at source, register within your local body, and account for what you generate.",
  obligations: [
    {
      id: "segregation",
      type: "bins",
      title: "Four-stream segregation at source",
      description:
        "Wet, dry, sanitary, and special-care waste collected and stored separately in color-coded bins.",
      binColors: [
        BRAND_COLORS.green,
        BRAND_COLORS.blue,
        BRAND_COLORS.red,
        BRAND_COLORS.charcoal,
      ],
    },
    {
      id: "ebwgr",
      type: "icon",
      icon: "file-check",
      iconBg: "#fef2f2",
      iconColor: BRAND_COLORS.red,
      title: "Extended Bulk Waste Generator Responsibility",
      description:
        "Eligible BWGs register with local bodies and ensure on-site wet processing or verified recovery.",
    },
    {
      id: "framework",
      type: "icon",
      icon: "bank",
      iconBg: "#f0f9ff",
      iconColor: BRAND_COLORS.blue,
      title: "Regulatory Framework",
      description:
        "Structured digital tracking, portal reporting, and periodic audits under ULB and SPCB/PCC norms.",
    },
  ],
  bwgHeading: "Bulk Waste Generator (BWG) Eligibility Criteria",
  bwgMetrics: [
    {
      label: "Built-up Floor Area",
      value: `${BWG_THRESHOLDS.floorAreaSqm.toLocaleString("en-IN")} m\u00B2 and above`,
    },
    {
      label: "Water Consumption",
      value: `${BWG_THRESHOLDS.waterLitersPerDay.toLocaleString("en-IN")} L/day`,
    },
    {
      label: "Solid Waste Generated",
      value: `${BWG_THRESHOLDS.dailyWasteKg} kg/day`,
    },
  ],
  checkEligibilityLabel: "Check Eligibility",
};
