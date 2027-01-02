import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Icon from "../components/common/Icon";
import PageMeta from "../components/common/PageMeta";
import SectionHeading from "../components/common/SectionHeading";
import AvailabilityMatrix from "../components/where-waste-goes/AvailabilityMatrix";
import RegionalAvailabilityMap from "../components/where-waste-goes/RegionalAvailabilityMap";
import ZeroWasteMovementBanner from "../components/where-waste-goes/ZeroWasteMovementBanner";
import {
  BRAND_INFO,
  ROUTES,
  VALID_STREAM_IDS,
  WASTE_STREAMS,
  getPickupPath,
} from "../data/siteConfig";

const WHERE_WASTE_GOES_SERVICE_SCHEMA = {
  "@type": "Service",
  name: "pREcure Four-Stream Waste Segregation & Regional Recovery Routing",
  serviceType: "Waste Segregation, Material Recovery & Authorized Disposal",
  provider: {
    "@type": "Organization",
    name: BRAND_INFO.legalName,
    alternateName: BRAND_INFO.shortName,
  },
  areaServed: ["Surat, Gujarat", "Gujarat", "Maharashtra"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Four Waste Streams",
    itemListElement: WASTE_STREAMS.map((stream) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: `${stream.name} — ${stream.destination}`,
        description: stream.destinationDetail,
      },
    })),
  },
};

export default function WhereWasteGoes() {
  const [searchParams] = useSearchParams();
  const rawStream = searchParams.get("stream");
  const normalized = rawStream ? rawStream.trim().toLowerCase() : "";
  const activeStreamId = VALID_STREAM_IDS.includes(normalized)
    ? normalized
    : null;

  const [selectedStateId, setSelectedStateId] = useState("all");

  return (
    <>
      <PageMeta
        title="Where Waste Goes in Surat & Regional Hubs | pREcure"
        description="See how pREcure routes wet, dry, sanitary, and general waste to composting, MRF recycling, and safe treatment across Surat, Gujarat, and regional hubs."
        canonicalPath={ROUTES.WHERE_WASTE_GOES}
        structuredData={[WHERE_WASTE_GOES_SERVICE_SCHEMA]}
      />

      <div className="wwg-page">
        <div className="container">
          <section aria-labelledby="wwg-heading">
            <SectionHeading
              as="h1"
              eyebrow="Transparent Waste Tech"
              title="Where Your Waste Goes"
              subtitle="Every bin connects to a dedicated recovery or safe-treatment pathway once separated cleanly at source."
            />

            <div className="row g-4 p-0">
              {WASTE_STREAMS.map((stream) => {
                const isHighlighted = activeStreamId === stream.id;
                return (
                  <div className="col-12 col-md-6" key={stream.id}>
                    <article
                      className="precure-surface-card p-4 h-100 d-flex flex-column justify-content-between gap-3"
                      style={
                        isHighlighted
                          ? {
                              borderColor: stream.accentColor,
                              boxShadow: `0 10px 28px rgba(15, 23, 42, 0.08), 0 0 0 3px ${stream.softBg}`,
                            }
                          : undefined
                      }
                    >
                      <div className="d-flex align-items-start gap-3">
                        <img
                          src={stream.image}
                          alt={stream.imageAlt}
                          width={stream.imageWidth}
                          height={stream.imageHeight}
                          loading="lazy"
                          decoding="async"
                          style={{
                            width: "64px",
                            height: "auto",
                            maxHeight: "92px",
                            objectFit: "contain",
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <span
                            className="waste-bin-badge mb-2"
                            style={{
                              backgroundColor: stream.softBg,
                              color: stream.accentColor,
                            }}
                          >
                            <span
                              className="waste-bin-badge__dot"
                              aria-hidden="true"
                            />
                            {stream.name}
                          </span>
                          <h2 className="h5 fw-bold mb-2">
                            {stream.destination}
                          </h2>
                          <p className="text-muted small mb-0">
                            {stream.destinationDetail}
                          </p>
                        </div>
                      </div>

                      <div className="pt-2 border-top d-flex align-items-center justify-content-between gap-2">
                        <Link
                          to={getPickupPath(stream.id)}
                          className="btn btn-sm rounded-pill fw-semibold text-white px-3 d-inline-flex align-items-center gap-1"
                          style={{
                            backgroundColor: stream.accentColor,
                            borderColor: stream.accentColor,
                          }}
                          data-cursor="link"
                        >
                          <span>PickUp {stream.shortLabel} Waste</span>
                          <Icon
                            name="arrow-right-short"
                            className="fs-6 lh-1"
                          />
                        </Link>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </section>

          <section
            className="wwg-availability-section"
            aria-labelledby="regional-availability-heading"
          >
            <div
              className="text-center mx-auto mb-4"
              style={{ maxWidth: "680px" }}
            >
              <h2
                id="regional-availability-heading"
                className="section-title mb-2"
              >
                Regional Availability Map &amp; Matrix
              </h2>
              <p className="small text-muted mb-0">
                Check active pREcure services, sorting hubs, and disposal
                pathways across regional municipal hubs.
              </p>
            </div>

            <div className="row g-4 align-items-stretch">
              <div className="col-12 col-lg-5">
                <RegionalAvailabilityMap
                  selectedStateId={selectedStateId}
                  onSelectState={setSelectedStateId}
                />
              </div>
              <div className="col-12 col-lg-7">
                <AvailabilityMatrix selectedStateId={selectedStateId} />
              </div>
            </div>
          </section>

          <ZeroWasteMovementBanner />
        </div>
      </div>
    </>
  );
}
