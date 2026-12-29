import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import HomeHero from "../components/home/HomeHero";
import JourneysStack from "../components/journey/JourneysStack";
import WasteTransformationSection from "../components/waste-process/WasteTransformationSection";

export default function Home() {
  return (
    <>
      <PageMeta
        title="ZeroPrecure (pREcure) | Smart Waste Segregation & Environmental Awareness"
        description="Discover responsible waste segregation with ZeroPrecure (pREcure). Learn where wet, dry, sanitary and general waste belongs through interactive awareness, truck journeys, and MRF transformation."
      />

      <HomeHero />

      <JourneysStack />

      <WasteTransformationSection />

      <CTASection />
    </>
  );
}
