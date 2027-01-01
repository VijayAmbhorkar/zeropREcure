import PageMeta from "../components/common/PageMeta";
import HomeHero from "../components/home/HomeHero";
import PolicyComplianceSection from "../components/home/PolicyComplianceSection";
import JourneysStack from "../components/journey/JourneysStack";
import WasteTransformationSection from "../components/waste-process/WasteTransformationSection";
import { ROUTES } from "../data/siteConfig";

export default function Home() {
  return (
    <>
      <PageMeta
        title="Waste Segregation & Collection in Surat | pREcure"
        description="Explore four-stream waste segregation, QR-tracked pickup, material recovery, and compliance support in Surat, Gujarat with pREcure."
        canonicalPath={ROUTES.HOME}
      />

      <HomeHero />

      <JourneysStack />

      <WasteTransformationSection />

      <PolicyComplianceSection />
    </>
  );
}
