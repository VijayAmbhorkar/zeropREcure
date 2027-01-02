import sampleCampaignVideo from "../assets/videos/preloader.mp4";

export const CAMPAIGNS = [
  {
    id: "surat-segregation-drive",
    title: "Surat Segregation Drive",
    description: "A sample field scene for four-stream segregation outreach.",
    image: "/media/segregation-campaign.jpg",
    alt: "Four color-coded collection bins and a field coordinator at a pREcure pickup",
    kind: "photo",
  },
  {
    id: "qr-community-pickup",
    title: "QR-Tracked Community Pickup",
    description: "A sample view of a pREcure team coordinating doorstep collection.",
    image: "/media/community-outreach.jpg",
    alt: "Community coordinator scanning a green collection bin beside a pREcure vehicle",
    kind: "photo",
  },
  {
    id: "recovery-preview",
    title: "Playable Campaign Video Sample",
    description:
      "A playable sample clip. Replace it with approved school-campaign footage before launch.",
    image: "/media/recovery-preview.webp",
    alt: "Sample poster for a pREcure resource-recovery campaign video",
    kind: "video",
    video: sampleCampaignVideo,
  },
  {
    id: "zero-waste-campus-drive",
    title: "Surat Campus Zero-Waste Drive",
    description: "Student volunteers practicing color-coded sorting with pREcure bins.",
    image: "/media/segregation-campaign.jpg",
    alt: "Campus waste segregation outreach with color-coded pREcure bins in Surat",
    kind: "photo",
  },
];
