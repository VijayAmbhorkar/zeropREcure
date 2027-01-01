import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import BWGEligibilityModal from "../components/common/BWGEligibilityModal";
import PageMeta from "../components/common/PageMeta";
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
  const isBwgFromUrl = searchParams.get("bwg") === "1";

  const [selectedStreamId, setSelectedStreamId] = useState(urlStream);
  const [quantity, setQuantity] = useState(() =>
    isBwgFromUrl ? "100kg-plus" : PICKUP_QUANTITY_OPTIONS[0].value
  );
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);

  useEffect(() => {
    setSelectedStreamId(urlStream);
  }, [urlStream]);

  useEffect(() => {
    if (isBwgFromUrl) {
      setQuantity("100kg-plus");
    }
  }, [isBwgFromUrl]);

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
        title="Schedule Waste Pickup in Surat | pREcure"
        description="Schedule QR-tracked doorstep pickup for wet, dry, sanitary, and general waste in Surat, Gujarat with pREcure."
        canonicalPath={ROUTES.PICKUP_YOUR_WASTE}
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
