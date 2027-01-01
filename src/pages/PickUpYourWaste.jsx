import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CTASection from "../components/common/CTASection";
import PageMeta from "../components/common/PageMeta";
import BWGEligibilityModal from "../components/pickup/BWGEligibilityModal";
import DispatchProofSection from "../components/pickup/DispatchProofSection";
import PickupHero from "../components/pickup/PickupHero";
import PickupScheduleForm from "../components/pickup/PickupScheduleForm";
import QRCollectionStrip from "../components/pickup/QRCollectionStrip";
import StreamBinSelector from "../components/pickup/StreamBinSelector";
import TestimonialsSection from "../components/pickup/TestimonialsSection";
import {
  PICKUP_QUANTITY_OPTIONS,
  ROUTES,
  WASTE_STREAMS,
  getStreamById,
  resolveStreamId,
} from "../data/siteConfig";

export default function PickUpYourWaste() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlStream = resolveStreamId(searchParams.get("stream"));

  const [selectedStreamId, setSelectedStreamId] = useState(urlStream);
  const [quantity, setQuantity] = useState(PICKUP_QUANTITY_OPTIONS[0].value);
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);

  useEffect(() => {
    setSelectedStreamId(urlStream);
  }, [urlStream]);

  const handleSelectStream = useCallback(
    (streamId) => {
      const resolved = resolveStreamId(streamId);
      setSelectedStreamId(resolved);
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set("stream", resolved);
      setSearchParams(nextParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const handleApplyFromModal = useCallback(
    (streamId, isBwgEligible) => {
      handleSelectStream(streamId);
      if (isBwgEligible) {
        setQuantity("100kg-plus");
      }
      setIsEligibilityOpen(false);
    },
    [handleSelectStream]
  );

  const selectedStream = getStreamById(selectedStreamId);

  return (
    <>
      <PageMeta
        title="PickUp Your Waste | pREcure — Zero Waste India Management (MH) Pvt Ltd"
        description="Schedule QR-tracked doorstep waste pickup for Wet, Dry, Sanitary, and General bins with pREcure by Zero Waste India Management (MH) Pvt Ltd."
        canonicalPath={ROUTES.PICKUP_YOUR_WASTE}
        serviceSchema
      />

      <PickupHero onOpenEligibility={() => setIsEligibilityOpen(true)} />

      <section
        id="pickup-scheduler"
        className="pickup-scheduler-section"
        aria-label="Segregated bin selector and pickup scheduling"
      >
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-7">
              <StreamBinSelector
                streams={WASTE_STREAMS}
                selectedStream={selectedStream}
                onSelectStream={handleSelectStream}
                onOpenEligibility={() => setIsEligibilityOpen(true)}
              />
            </div>

            <div className="col-12 col-lg-5">
              <PickupScheduleForm
                streams={WASTE_STREAMS}
                selectedStream={selectedStream}
                quantity={quantity}
                quantityOptions={PICKUP_QUANTITY_OPTIONS}
                onChangeStream={handleSelectStream}
                onChangeQuantity={setQuantity}
                onOpenEligibility={() => setIsEligibilityOpen(true)}
              />
            </div>
          </div>
        </div>
      </section>

      <QRCollectionStrip />

      <DispatchProofSection />

      <TestimonialsSection />

      <CTASection
        title="Want to Practice Sorting First?"
        description="Return to the interactive Waste Guide tray to test which bin holds each household waste item."
        primaryLabel="Open Waste Guide"
        primaryTo={ROUTES.HOME}
        secondaryLabel="Where Waste Goes"
        secondaryTo={ROUTES.WHERE_WASTE_GOES}
      />

      <BWGEligibilityModal
        isOpen={isEligibilityOpen}
        streams={WASTE_STREAMS}
        selectedStreamId={selectedStream.id}
        onClose={() => setIsEligibilityOpen(false)}
        onApplyStream={handleApplyFromModal}
      />
    </>
  );
}
