import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import HomeHero from "../components/home/HomeHero";
import JourneysStack from "../components/journey/JourneysStack";
import WasteTransformationSection from "../components/waste-process/WasteTransformationSection";
import { ROUTES } from "../data/siteConfig";

export default function Home() {
  return (
    <>
      <PageMeta
        title="Waste Guide & Segregation | pREcure — Zero Waste India Management (MH) Pvt Ltd"
        description="Explore interactive four-stream waste segregation, collection truck journeys, and MRF transformation with pREcure by Zero Waste India Management (MH) Pvt Ltd."
        canonicalPath={ROUTES.HOME}
        serviceSchema
      />

      <HomeHero />

      <JourneysStack />

      <WasteTransformationSection />

      <CTASection />
    </>
  );
}
