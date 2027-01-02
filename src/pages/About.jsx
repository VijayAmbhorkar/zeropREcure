import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import PageMeta from "../components/common/PageMeta";
import Icon from "../components/common/Icon";
import RevealOnScroll from "../components/common/RevealOnScroll";
import SliderNavButtons from "../components/common/SliderNavButtons";
import { useSmartSwiperAutoplay } from "../hooks/useSmartSwiperAutoplay";
import aboutHeroPhoto from "../assets/images/pickup/dispatch-proof.jpg";
import { AWARDS } from "../data/awards";
import { CAMPAIGNS } from "../data/campaigns";
import { CERTIFICATES } from "../data/certificates";
import { FAQS } from "../data/faqs";
import {
  BRAND_INFO,
  CONTACT_INFO,
  ROUTES,
  WASTE_STREAMS,
} from "../data/siteConfig";
import { openWhatsApp } from "../utils/whatsapp";
import "../styles/about.css";

const FAQ_SCHEMA = {
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

const ABOUT_SERVICE_SCHEMA = {
  "@type": "Service",
  name: "pREcure Four-Stream Waste Segregation & School Outreach",
  serviceType: "Waste Segregation, Doorstep QR Collection & Community Campaigns",
  provider: {
    "@type": "Organization",
    name: BRAND_INFO.legalName,
    alternateName: BRAND_INFO.shortName,
  },
  areaServed: BRAND_INFO.region,
};

function PreviewModal({ item, onClose }) {
  const closeButton = useRef(null);
  useEffect(() => {
    if (!item) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;
  return (
    <div
      className="about-modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="about-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
      >
        <button
          ref={closeButton}
          className="about-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close preview"
        >
          <Icon name="close" />
        </button>
        <img src={item.image} alt={item.alt} width="1200" height="800" />
        <h2 id="about-modal-title" className="h5 fw-bold mt-3">
          {item.title}
        </h2>
        <p className="text-muted mb-0">{item.detail || item.description}</p>
      </section>
    </div>
  );
}

export default function About() {
  const [preview, setPreview] = useState(null);
  const [contactError, setContactError] = useState("");
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const campaignsSwiper = useSmartSwiperAutoplay({ reducedMotion });
  const certificatesSwiper = useSmartSwiperAutoplay({ reducedMotion });

  const handleEnquiry = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const contact = String(data["Phone or Email"] || "").trim();
    const validPhone = /^[6-9]\d{9}$/.test(contact.replace(/\D/g, ""));
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    if (!validPhone && !validEmail) {
      setContactError("Enter a valid Indian mobile number or email address.");
      return;
    }
    setContactError("");
    openWhatsApp(data, "Hello pREcure team, I would like to enquire about waste management services.");
    form.reset();
  };

  return (
    <>
      <PageMeta
        title="Who We Are | pREcure — Surat, Gujarat"
        description="Meet pREcure in Surat, Gujarat. Learn about four-stream segregation, community campaigns, compliance, and responsible waste recovery."
        canonicalPath={ROUTES.ABOUT}
        structuredData={[ABOUT_SERVICE_SCHEMA, FAQ_SCHEMA]}
      />

      <div className="about-page">
        <section
          className="about-hero section-space"
          aria-labelledby="about-title"
        >
          <div className="container">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-12 col-lg-5">
                <span className="section-eyebrow">Who We Are</span>
                <h1 id="about-title" className="about-hero__title">
                  Pioneering Sustainable Waste Management in Surat
                </h1>
                <p className="about-hero__copy">
                  pREcure drives everyday segregation, QR-tracked doorstep
                  collection, and scientific resource recovery for Surat
                  communities.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <Link
                    className="btn about-button about-button--primary"
                    to={ROUTES.PICKUP_YOUR_WASTE}
                  >
                    Schedule a Pickup{" "}
                    <Icon name="arrow-right" />
                  </Link>
                  <a
                    className="btn about-button about-button--outline"
                    href={BRAND_INFO.movementUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit ZERO WASTE MOVEMENT <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <div className="col-12 col-lg-7">
                <img
                  className="about-hero__image"
                  src={aboutHeroPhoto}
                  alt="Field coordinator, four color-coded QR bins, and pREcure collection vehicle at a community pickup"
                  width="1344"
                  height="768"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <RevealOnScroll
          as="section"
          className="about-section"
          aria-labelledby="mission-heading"
        >
          <div className="container">
            <div className="about-section__heading">
              <h2 id="mission-heading">Our Mission &amp; Four-Stream Vision</h2>
              <p>
                Empowering citizens and institutions to achieve 100% source
                segregation.
              </p>
            </div>
            <div className="row g-3">
              {WASTE_STREAMS.map((stream) => (
                <div className="col-12 col-sm-6 col-xl-3" key={stream.id}>
                  <article className={`stream-card stream-card--${stream.id}`}>
                    <span className="stream-card__icon" aria-hidden="true">
                      <Icon
                        name={
                          stream.id === "wet"
                            ? "recycle"
                            : stream.id === "dry"
                              ? "box"
                              : stream.id === "sanitary"
                                ? "bandage"
                                : "trash"
                        }
                      />
                    </span>
                    <h3>{stream.selectorLabel}</h3>
                    <p>{stream.shortDescription}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll
          as="section"
          className="about-section"
          aria-labelledby="campaigns-heading"
        >
          <div className="container">
            <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2 mb-3">
              <div className="about-section__heading mb-0">
                <h2 id="campaigns-heading">
                  School Campaigns &amp; Community Outreach
                </h2>
                <p>
                  Practical learning, shared across institutions, schools, and
                  urban neighborhoods.
                </p>
              </div>
              <SliderNavButtons
                onPrevRef={campaignsSwiper.setPrevEl}
                onNextRef={campaignsSwiper.setNextEl}
                prevLabel="Previous slide"
                nextLabel="Next slide"
              />
            </div>
            <div
              ref={campaignsSwiper.containerRef}
              onMouseEnter={campaignsSwiper.handlePointerEnter}
              onMouseLeave={campaignsSwiper.handlePointerLeave}
            >
              <Swiper
                className="about-swiper"
                modules={[Autoplay, Pagination, Navigation]}
                slidesPerView={1}
                spaceBetween={18}
                loop
                autoplay={
                  reducedMotion
                    ? false
                    : {
                        delay: 4200,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                      }
                }
                pagination={{ clickable: true }}
                navigation={{
                  prevEl: campaignsSwiper.prevEl,
                  nextEl: campaignsSwiper.nextEl,
                }}
                onBeforeInit={(swiper) => {
                  if (
                    swiper.params.navigation &&
                    typeof swiper.params.navigation !== "boolean"
                  ) {
                    swiper.params.navigation.prevEl = campaignsSwiper.prevEl;
                    swiper.params.navigation.nextEl = campaignsSwiper.nextEl;
                  }
                }}
                onSwiper={campaignsSwiper.handleSwiperInit}
                onSlideChange={campaignsSwiper.handleSlideChange}
                aria-label="School campaigns and community outreach"
                breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
              >
                {CAMPAIGNS.map((campaign) => (
                  <SwiperSlide key={campaign.id}>
                    <article className="campaign-card">
                      {campaign.kind === "video" ? (
                        <video
                          className="campaign-card__video"
                          controls
                          preload="metadata"
                          poster={campaign.image}
                          width="1200"
                          height="750"
                          aria-label={campaign.title}
                          onPlay={campaignsSwiper.handleVideoPlay}
                          onPause={campaignsSwiper.handleVideoStop}
                          onEnded={campaignsSwiper.handleVideoStop}
                        >
                          <source src={campaign.video} type="video/mp4" />
                          <track
                            kind="captions"
                            src="/media/campaign-video-sample.vtt"
                            srcLang="en"
                            label="English captions"
                            default
                          />
                          Your browser does not support HTML video.
                        </video>
                      ) : (
                        <button
                          type="button"
                          className="campaign-card__preview"
                          onClick={() => setPreview(campaign)}
                          aria-label={`View: ${campaign.title}`}
                        >
                          <img
                            src={campaign.image}
                            alt={campaign.alt}
                            width="1200"
                            height="750"
                            loading="lazy"
                          />
                        </button>
                      )}
                      <div className="campaign-card__body">
                        <h3>{campaign.title}</h3>
                        <p>{campaign.description}</p>
                      </div>
                    </article>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll
          as="section"
          className="about-section"
          aria-labelledby="awards-heading"
        >
          <div className="container">
            <div className="awards-strip">
              <h2 id="awards-heading">
                <Icon name="award" /> Awards &amp;
                Community Recognition
              </h2>
              <div className="row g-3">
                {AWARDS.map((award) => (
                  <div className="col-6 col-lg-3" key={award.id}>
                    <article className="award-item">
                      <Icon name="patch-check" />
                      <div>
                        <h3>{award.title}</h3>
                        <p>{award.detail}</p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll
          as="section"
          className="about-section"
          aria-labelledby="certificates-heading"
        >
          <div className="container">
            <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-2 mb-3">
              <div className="about-section__heading mb-0">
                <h2 id="certificates-heading">
                  Certifications &amp; Statutory Compliance
                </h2>
                <p>
                  Sample document designs for preview; replace with verified,
                  current certificates.
                </p>
              </div>
              <SliderNavButtons
                onPrevRef={certificatesSwiper.setPrevEl}
                onNextRef={certificatesSwiper.setNextEl}
                prevLabel="Previous slide"
                nextLabel="Next slide"
              />
            </div>
            <div
              ref={certificatesSwiper.containerRef}
              onMouseEnter={certificatesSwiper.handlePointerEnter}
              onMouseLeave={certificatesSwiper.handlePointerLeave}
            >
              <Swiper
                className="about-swiper certificate-swiper"
                modules={[Autoplay, Pagination, Navigation]}
                slidesPerView={1}
                spaceBetween={18}
                loop
                autoplay={
                  reducedMotion
                    ? false
                    : {
                        delay: 5000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                      }
                }
                pagination={{ clickable: true }}
                navigation={{
                  prevEl: certificatesSwiper.prevEl,
                  nextEl: certificatesSwiper.nextEl,
                }}
                onBeforeInit={(swiper) => {
                  if (
                    swiper.params.navigation &&
                    typeof swiper.params.navigation !== "boolean"
                  ) {
                    swiper.params.navigation.prevEl = certificatesSwiper.prevEl;
                    swiper.params.navigation.nextEl = certificatesSwiper.nextEl;
                  }
                }}
                onSwiper={certificatesSwiper.handleSwiperInit}
                onSlideChange={certificatesSwiper.handleSlideChange}
                aria-label="Certifications and statutory compliance certificates"
                breakpoints={{
                  640: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
              >
                {CERTIFICATES.map((certificate) => (
                  <SwiperSlide key={certificate.id}>
                    <button
                      type="button"
                      className="certificate-card"
                      onClick={() =>
                        setPreview({
                          ...certificate,
                          detail: certificate.detail,
                          kind: "certificate",
                        })
                      }
                      aria-label={`Preview ${certificate.title} sample certificate`}
                    >
                      <img
                        src={certificate.image}
                        alt={certificate.alt}
                        width="800"
                        height="500"
                        loading="lazy"
                      />
                      <span>
                        <strong>{certificate.title}</strong>
                        <small>{certificate.detail} · sample</small>
                      </span>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll
          as="section"
          className="about-section"
          aria-labelledby="enquiry-heading"
        >
          <div className="container">
            <div className="enquiry-card">
              <div className="enquiry-card__intro">
                <span className="section-eyebrow">Connect with our team</span>
                <h2 id="enquiry-heading">Send an Enquiry</h2>
                <p>
                  Interested in a school workshop, waste segregation, or a
                  collection plan? Share a few details and our team will follow
                  up.
                </p>
                <p className="about-contact-links">
                  <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                  <span aria-hidden="true"> · </span>
                  <a href={`tel:+91${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
                </p>
                <a
                  href={BRAND_INFO.movementUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn about ZERO WASTE MOVEMENT{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <form className="enquiry-form" onSubmit={handleEnquiry}>
                <label>
                  Full Name
                  <input name="Full Name" autoComplete="name" required />
                </label>
                <label>
                  School / Organization
                  <input
                    name="School / Organization"
                    autoComplete="organization"
                  />
                </label>
                <label>
                  Phone or Email
                  <input
                    name="Phone or Email"
                    autoComplete="email"
                    required
                    aria-describedby="contact-error"
                  />
                </label>
                <label>
                  City / District
                  <input name="City / District" autoComplete="address-level2" />
                </label>
                <label className="enquiry-form__message">
                  Message
                  <textarea name="Message" rows="3" required />
                </label>
                {contactError && (
                  <p
                    className="enquiry-form__error"
                    id="contact-error"
                    role="alert"
                  >
                    {contactError}
                  </p>
                )}
                <button
                  className="btn about-button about-button--primary enquiry-form__submit"
                  type="submit"
                >
                  Send Enquiry{" "}
                  <Icon name="arrow-right" />
                </button>
              </form>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll
          as="section"
          className="about-section about-faq-section"
          aria-labelledby="faq-heading"
        >
          <div className="container">
            <div className="about-section__heading">
              <h2 id="faq-heading">Frequently Asked Questions</h2>
            </div>
            <div className="accordion about-faqs" id="about-faq-accordion">
              {FAQS.map((faq, index) => (
                <article className="accordion-item" key={faq.id}>
                  <h3 className="accordion-header" id={`faq-heading-${faq.id}`}>
                    <button
                      className={`accordion-button ${index === 0 ? "" : "collapsed"}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq-collapse-${faq.id}`}
                      aria-expanded={index === 0}
                      aria-controls={`faq-collapse-${faq.id}`}
                    >
                      {faq.question}
                    </button>
                  </h3>
                  <div
                    id={`faq-collapse-${faq.id}`}
                    className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                    aria-labelledby={`faq-heading-${faq.id}`}
                    data-bs-parent="#about-faq-accordion"
                  >
                    <div className="accordion-body">{faq.answer}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <PreviewModal item={preview} onClose={() => setPreview(null)} />
    </>
  );
}
