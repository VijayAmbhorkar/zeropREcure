import { Link, useSearchParams } from "react-router-dom";
import PageMeta from "../components/common/PageMeta";
import Icon from "../components/common/Icon";
import SectionHeading from "../components/common/SectionHeading";
import {
  ROUTES,
  VALID_STREAM_IDS,
  WASTE_STREAMS,
  getPickupPath,
} from "../data/siteConfig";

export default function WhereWasteGoes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawStream = searchParams.get("stream");
  const normalized = rawStream ? rawStream.trim().toLowerCase() : "";
  const activeStreamId = VALID_STREAM_IDS.includes(normalized)
    ? normalized
    : null;

  const handleFilterStream = (streamId) => {
    const nextParams = new URLSearchParams(searchParams);
    if (!streamId) {
      nextParams.delete("stream");
    } else {
      nextParams.set("stream", streamId);
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <>
      <PageMeta
        title="Where Waste Goes in Surat | pREcure"
        description="See how pREcure routes wet, dry, sanitary, and general waste to composting, material recovery, and safe treatment in Surat, Gujarat."
        canonicalPath={ROUTES.WHERE_WASTE_GOES}
      />

      <section className="container" style={{ paddingBlock: "25px" }}>
        <div>
          <SectionHeading
            as="h1"
            eyebrow="Transparent Waste Tech"
            title="Where Your Waste Goes"
            subtitle="Every bin connects to a dedicated recovery or safe-treatment pathway once separated cleanly at source."
          />

          <div
            className="d-flex flex-wrap justify-content-center gap-2 mb-4"
            role="group"
            aria-label="Filter downstream waste pathway"
          >
            <button
              type="button"
              className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                !activeStreamId ? "btn-dark" : "btn-outline-secondary"
              }`}
              onClick={() => handleFilterStream(null)}
            >
              All 4 Streams
            </button>
            {WASTE_STREAMS.map((stream) => {
              const isSelected = activeStreamId === stream.id;
              return (
                <button
                  key={stream.id}
                  type="button"
                  className={`btn btn-sm rounded-pill px-3 fw-semibold ${
                    isSelected ? "text-white" : "btn-outline-secondary"
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: stream.accentColor,
                          borderColor: stream.accentColor,
                        }
                      : undefined
                  }
                  onClick={() => handleFilterStream(stream.id)}
                >
                  {stream.name}
                </button>
              );
            })}
          </div>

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
                      <span className="small text-muted">{stream.badge}</span>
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
                        <Icon name="arrow-right-short" className="fs-6 lh-1" />
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
