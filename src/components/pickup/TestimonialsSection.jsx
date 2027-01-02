import { useRef, useState } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { COMMUNITY_TESTIMONIALS } from "../../data/siteConfig";
import { useSmartSwiperAutoplay } from "../../hooks/useSmartSwiperAutoplay";
import Icon from "../common/Icon";

export default function TestimonialsSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [reducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const {
    containerRef,
    handleSwiperInit,
    handleSlideChange,
    handlePointerEnter,
    handlePointerLeave,
  } = useSmartSwiperAutoplay({ reducedMotion });

  return (
    <section
      className="pickup-testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-2 gap-md-3 mb-2 mb-md-3">
          <div>
            <span className="section-eyebrow mb-2">Community Trust</span>
            <h2 id="testimonials-heading" className="h3 fw-bold mb-1">
              Trusted by Housing Societies &amp; Campuses
            </h2>
            <p className="small text-muted mb-0">
              How residential committees and facility teams in Surat maintain clean
              four-stream compliance.
            </p>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              ref={prevRef}
              type="button"
              className="testimonials-nav-btn"
              aria-label="Previous testimonial"
              data-cursor="link"
            >
              <Icon name="chevron-left" />
            </button>
            <button
              ref={nextRef}
              type="button"
              className="testimonials-nav-btn"
              aria-label="Next testimonial"
              data-cursor="link"
            >
              <Icon name="chevron-right" />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="testimonials-swiper-wrap"
          onMouseEnter={handlePointerEnter}
          onMouseLeave={handlePointerLeave}
        >
          <Swiper
            className="testimonials-swiper"
            modules={[Autoplay, Navigation, Pagination]}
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
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              if (swiper.params.navigation && typeof swiper.params.navigation !== "boolean") {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            onSwiper={handleSwiperInit}
            onSlideChange={handleSlideChange}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            aria-label="Client testimonials carousel"
          >
            {COMMUNITY_TESTIMONIALS.map((item) => (
              <SwiperSlide key={item.id} className="h-auto d-flex">
                <article className="precure-surface-card p-4 d-flex flex-column justify-content-between w-100">
                  <div>
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <img
                        src={item.avatar}
                        alt={`${item.author} circular portrait`}
                        width="52"
                        height="52"
                        loading="lazy"
                        decoding="async"
                        className="testimonial-avatar"
                      />
                      <div className="min-w-0">
                        <div className="fw-bold small text-dark text-truncate">
                          {item.author}
                        </div>
                        <div className="small text-muted">
                          {item.role} &middot; {item.city}
                        </div>
                      </div>
                    </div>

                    <div
                      className="d-flex align-items-center justify-content-between gap-2 mb-3"
                    >
                      <div
                        className="testimonial-stars"
                        aria-label={`${item.rating} out of 5 green stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Icon
                            key={`${item.id}-star-${idx}`}
                            name="star"
                            className="testimonial-star"
                          />
                        ))}
                      </div>
                      <span className="badge rounded-pill text-bg-light border text-success">
                        {item.streamTag}
                      </span>
                    </div>

                    <p className="small text-dark mb-0">&ldquo;{item.quote}&rdquo;</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
