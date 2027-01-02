import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/common/Icon";
import PageMeta from "../components/common/PageMeta";
import {
  EVENT_REGISTRATION_CONFIG,
  ROUTES,
  WASTE_STREAMS,
} from "../data/siteConfig";
import { openWhatsApp } from "../utils/whatsapp";

const INITIAL_EVENT_FORM = {
  startDateTime: "",
  endDateTime: "",
  durationOverride: "",
  eventName: "",
  eventCategory: EVENT_REGISTRATION_CONFIG.eventCategories[0],
  venueName: "",
  fullAddress: "",
  pincode: "",
  city: "Surat, Gujarat",
  expectedAttendees: "",
  selectedStreams: ["wet", "dry"],
  applicantType: EVENT_REGISTRATION_CONFIG.applicantTypes[0],
  authorizedPerson: "",
  phone: "",
  email: "",
  undertakingAccepted: false,
};

function computeDurationText(startStr, endStr) {
  if (!startStr || !endStr) return "";
  const start = new Date(startStr);
  const end = new Date(endStr);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return "";
  const diffMs = end.getTime() - start.getTime();
  if (diffMs <= 0) return "";
  const totalMinutes = Math.round(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  const parts = [];
  if (days > 0) parts.push(`${days} day${days > 1 ? "s" : ""}`);
  if (hours > 0) parts.push(`${hours} hr${hours > 1 ? "s" : ""}`);
  if (mins > 0 && days === 0) parts.push(`${mins} min`);
  return parts.join(" ") || "Less than 1 hr";
}

function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export default function EventRegistration() {
  const [form, setForm] = useState(INITIAL_EVENT_FORM);
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);

  const computedDuration = useMemo(
    () => computeDurationText(form.startDateTime, form.endDateTime),
    [form.startDateTime, form.endDateTime],
  );

  const displayDuration = form.durationOverride || computedDuration;

  const handleField = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const toggleStream = (streamId) => {
    setForm((prev) => {
      const exists = prev.selectedStreams.includes(streamId);
      const next = exists
        ? prev.selectedStreams.filter((id) => id !== streamId)
        : [...prev.selectedStreams, streamId];
      return { ...prev, selectedStreams: next };
    });
    if (errors.selectedStreams) {
      setErrors((prev) => ({ ...prev, selectedStreams: "" }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.startDateTime) {
      next.startDateTime = "Select event start date and time.";
    }
    if (!form.endDateTime) {
      next.endDateTime = "Select event end date and time.";
    } else if (
      form.startDateTime &&
      new Date(form.endDateTime).getTime() <= new Date(form.startDateTime).getTime()
    ) {
      next.endDateTime = "End date & time must be after start date & time.";
    }
    if (!form.eventName.trim()) {
      next.eventName = "Enter the event name.";
    }
    if (!form.venueName.trim()) {
      next.venueName = "Enter the venue or location name.";
    }
    if (!form.fullAddress.trim() || form.fullAddress.trim().length < 6) {
      next.fullAddress = "Enter the complete street address in Surat, Gujarat.";
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      next.pincode = "Enter a valid 6-digit pincode.";
    }
    if (!form.expectedAttendees || Number(form.expectedAttendees) < 1) {
      next.expectedAttendees = "Enter expected number of attendees.";
    }
    if (form.selectedStreams.length === 0) {
      next.selectedStreams = "Select at least one waste stream.";
    }
    if (!form.authorizedPerson.trim()) {
      next.authorizedPerson = "Enter authorized contact person name.";
    }
    if (!/^[6-9]\d{9}$/.test(normalizePhone(form.phone))) {
      next.phone = "Enter a valid 10-digit Indian mobile / WhatsApp number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!form.undertakingAccepted) {
      next.undertakingAccepted =
        "Please accept the compliance declaration before submitting.";
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const streamNames = WASTE_STREAMS.filter((stream) =>
      form.selectedStreams.includes(stream.id),
    ).map((stream) => stream.name);

    const refCode = `EVT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);

    openWhatsApp(
      {
        "Intimation Reference": refCode,
        "Event Name": form.eventName.trim(),
        "Event Category": form.eventCategory,
        "Start Date & Time": form.startDateTime,
        "End Date & Time": form.endDateTime,
        "Event Duration": displayDuration || "As scheduled",
        "Venue / Location": form.venueName.trim(),
        "Full Address": form.fullAddress.trim(),
        Pincode: form.pincode.trim(),
        "City / District": form.city.trim(),
        "Expected Attendees": form.expectedAttendees,
        "Waste Streams Generated": streamNames.join(", "),
        "Applicant / Organisation Type": form.applicantType,
        "Authorized Person": form.authorizedPerson.trim(),
        "Mobile / WhatsApp": `+91 ${normalizePhone(form.phone)}`,
        Email: form.email.trim(),
        "Compliance Undertaking": "Declared & Accepted",
      },
      "Event Waste Intimation",
    );
  };

  const handleReset = () => {
    setForm(INITIAL_EVENT_FORM);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <>
      <PageMeta
        title="Event Waste Intimation & Registration | pREcure — Surat, Gujarat"
        description="Register events with 100+ attendees in Surat, Gujarat for advance municipal waste intimation and four-stream segregated collection with pREcure."
        canonicalPath={ROUTES.EVENT_REGISTRATION}
      />

      <section className="event-reg-page" aria-labelledby="event-reg-heading">
        <div className="container">
          <div className="event-reg-header">
            <span className="section-eyebrow mb-2">
              <Icon name="calendar" />
              <span>Event Waste Management &amp; Compliance</span>
            </span>
            <h1 id="event-reg-heading" className="event-reg-title">
              Event Waste Intimation &amp; Registration
            </h1>
            <p className="event-reg-subtitle">
              Official registration for public, commercial, and community events in
              Surat, Gujarat. Ensure responsible source segregation and authorized waste
              collection as per SWM guidelines.
            </p>
          </div>

          <div className="mx-auto" style={{ maxWidth: "960px" }}>
            {/* 100+ Gathering Notice Banner */}
            <aside className="event-notice-banner" aria-label="100 plus gathering notice">
              <div className="d-flex align-items-start gap-3">
                <span className="fs-4 text-success flex-shrink-0" aria-hidden="true">
                  <Icon name="calendar" />
                </span>
                <div>
                  <h2 className="h6 fw-bold text-dark mb-1">
                    {EVENT_REGISTRATION_CONFIG.noticeTitle}
                  </h2>
                  <p className="small text-dark mb-0">
                    <strong>Notice:</strong> {EVENT_REGISTRATION_CONFIG.noticeText}
                  </p>
                </div>
              </div>
            </aside>

            {submittedRef && (
              <div
                className="alert alert-success rounded-4 p-3 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2"
                role="status"
                aria-live="polite"
              >
                <div>
                  <strong className="d-block">
                    Event Intimation Prepared ({submittedRef})
                  </strong>
                  <span className="small">
                    Your details for <strong>{form.eventName}</strong> were compiled for
                    WhatsApp submission to pREcure Surat Desk.
                  </span>
                </div>
                <Link
                  to={ROUTES.PICKUP_YOUR_WASTE}
                  className="btn btn-sm btn-outline-success rounded-pill fw-semibold"
                >
                  Back to PickUp Your Waste
                </Link>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* 1. Event Schedule */}
              <div className="event-section-card">
                <span className="event-section-eyebrow">Event Date &amp; Time</span>
                <h2 className="event-section-heading">1. Event Schedule</h2>
                <div className="row g-3">
                  <div className="col-12 col-md-4">
                    <label htmlFor="evtStart" className="form-label small fw-semibold mb-1">
                      Event Start Date &amp; Time *
                    </label>
                    <input
                      id="evtStart"
                      type="datetime-local"
                      className={`form-control ${errors.startDateTime ? "is-invalid" : ""}`}
                      value={form.startDateTime}
                      onChange={handleField("startDateTime")}
                      required
                    />
                    {errors.startDateTime && (
                      <div className="invalid-feedback">{errors.startDateTime}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label htmlFor="evtEnd" className="form-label small fw-semibold mb-1">
                      Event End Date &amp; Time *
                    </label>
                    <input
                      id="evtEnd"
                      type="datetime-local"
                      className={`form-control ${errors.endDateTime ? "is-invalid" : ""}`}
                      value={form.endDateTime}
                      onChange={handleField("endDateTime")}
                      required
                    />
                    {errors.endDateTime && (
                      <div className="invalid-feedback">{errors.endDateTime}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label htmlFor="evtDuration" className="form-label small fw-semibold mb-1">
                      Event Duration
                    </label>
                    <input
                      id="evtDuration"
                      type="text"
                      className="form-control"
                      placeholder="Estimated hours / days"
                      value={displayDuration}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          durationOverride: event.target.value,
                        }))
                      }
                    />
                  </div>
                </div>
              </div>

              {/* 2. Event & Venue Information */}
              <div className="event-section-card">
                <span className="event-section-eyebrow">Event Details</span>
                <h2 className="event-section-heading">2. Event &amp; Venue Information</h2>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="evtName" className="form-label small fw-semibold mb-1">
                      Event Name *
                    </label>
                    <input
                      id="evtName"
                      type="text"
                      className={`form-control ${errors.eventName ? "is-invalid" : ""}`}
                      placeholder="e.g. Annual Surat Trade Expo 2027"
                      value={form.eventName}
                      onChange={handleField("eventName")}
                      required
                    />
                    {errors.eventName && (
                      <div className="invalid-feedback">{errors.eventName}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="evtCategory" className="form-label small fw-semibold mb-1">
                      Event Category *
                    </label>
                    <select
                      id="evtCategory"
                      className="form-select"
                      value={form.eventCategory}
                      onChange={handleField("eventCategory")}
                    >
                      {EVENT_REGISTRATION_CONFIG.eventCategories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="evtVenue" className="form-label small fw-semibold mb-1">
                      Event Venue / Location Name *
                    </label>
                    <input
                      id="evtVenue"
                      type="text"
                      className={`form-control ${errors.venueName ? "is-invalid" : ""}`}
                      placeholder="Venue name / hall / open ground"
                      value={form.venueName}
                      onChange={handleField("venueName")}
                      required
                    />
                    {errors.venueName && (
                      <div className="invalid-feedback">{errors.venueName}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="evtAddress" className="form-label small fw-semibold mb-1">
                      Full Address (Surat, Gujarat) *
                    </label>
                    <input
                      id="evtAddress"
                      type="text"
                      className={`form-control ${errors.fullAddress ? "is-invalid" : ""}`}
                      placeholder="Complete venue street address, Surat, Gujarat"
                      value={form.fullAddress}
                      onChange={handleField("fullAddress")}
                      required
                    />
                    {errors.fullAddress && (
                      <div className="invalid-feedback">{errors.fullAddress}</div>
                    )}
                  </div>

                  <div className="col-12 col-sm-4 col-md-3">
                    <label htmlFor="evtPincode" className="form-label small fw-semibold mb-1">
                      Pincode *
                    </label>
                    <input
                      id="evtPincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      className={`form-control ${errors.pincode ? "is-invalid" : ""}`}
                      placeholder="e.g. 395007"
                      value={form.pincode}
                      onChange={handleField("pincode")}
                      required
                    />
                    {errors.pincode && (
                      <div className="invalid-feedback">{errors.pincode}</div>
                    )}
                  </div>

                  <div className="col-12 col-sm-4 col-md-3">
                    <label htmlFor="evtCity" className="form-label small fw-semibold mb-1">
                      City / District *
                    </label>
                    <input
                      id="evtCity"
                      type="text"
                      className="form-control"
                      value={form.city}
                      onChange={handleField("city")}
                      required
                    />
                  </div>

                  <div className="col-12 col-sm-4 col-md-6">
                    <label htmlFor="evtAttendees" className="form-label small fw-semibold mb-1">
                      Expected Attendees / Visitors *
                    </label>
                    <input
                      id="evtAttendees"
                      type="number"
                      min="1"
                      className={`form-control ${errors.expectedAttendees ? "is-invalid" : ""}`}
                      placeholder="e.g. 500"
                      value={form.expectedAttendees}
                      onChange={handleField("expectedAttendees")}
                      required
                    />
                    {errors.expectedAttendees && (
                      <div className="invalid-feedback">{errors.expectedAttendees}</div>
                    )}
                  </div>

                  <div className="col-12">
                    <span className="form-label small fw-semibold d-block mb-2">
                      Waste Streams Generated *
                    </span>
                    <div className="event-stream-grid">
                      {WASTE_STREAMS.map((stream) => {
                        const checked = form.selectedStreams.includes(stream.id);
                        return (
                          <label
                            key={stream.id}
                            className={`event-stream-chip ${checked ? "is-checked" : ""}`}
                            style={{
                              "--stream-accent": stream.accentColor,
                              "--stream-soft": stream.softBg,
                            }}
                          >
                            <input
                              type="checkbox"
                              className="form-check-input mt-0"
                              checked={checked}
                              onChange={() => toggleStream(stream.id)}
                            />
                            <span className="small fw-semibold text-dark">
                              {stream.name}
                            </span>
                            <span className="event-stream-badge ms-auto">
                              {stream.shortLabel}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.selectedStreams && (
                      <div className="text-danger small mt-1">
                        {errors.selectedStreams}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. Organiser & Contact Information */}
              <div className="event-section-card">
                <span className="event-section-eyebrow">Applicant &amp; Organiser Details</span>
                <h2 className="event-section-heading">3. Organiser &amp; Contact Information</h2>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="evtOrgType" className="form-label small fw-semibold mb-1">
                      Applicant / Organisation Type *
                    </label>
                    <select
                      id="evtOrgType"
                      className="form-select"
                      value={form.applicantType}
                      onChange={handleField("applicantType")}
                    >
                      {EVENT_REGISTRATION_CONFIG.applicantTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="evtPerson" className="form-label small fw-semibold mb-1">
                      Authorized Person Name *
                    </label>
                    <input
                      id="evtPerson"
                      type="text"
                      className={`form-control ${errors.authorizedPerson ? "is-invalid" : ""}`}
                      placeholder="Full name of designated contact person"
                      value={form.authorizedPerson}
                      onChange={handleField("authorizedPerson")}
                      required
                    />
                    {errors.authorizedPerson && (
                      <div className="invalid-feedback">{errors.authorizedPerson}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="evtPhone" className="form-label small fw-semibold mb-1">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="evtPhone"
                      type="tel"
                      inputMode="numeric"
                      className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                      placeholder="10-digit mobile / WhatsApp number"
                      value={form.phone}
                      onChange={handleField("phone")}
                      required
                    />
                    {errors.phone && (
                      <div className="invalid-feedback">{errors.phone}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="evtEmail" className="form-label small fw-semibold mb-1">
                      Email Address *
                    </label>
                    <input
                      id="evtEmail"
                      type="email"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      placeholder="organiser@example.in"
                      value={form.email}
                      onChange={handleField("email")}
                      required
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* 4. Compliance Undertaking */}
              <div className="event-section-card mb-0">
                <span className="event-section-eyebrow">
                  Compliance Declaration &amp; Submission
                </span>
                <h2 className="event-section-heading">4. Compliance Undertaking</h2>

                <div className="form-check mb-3">
                  <input
                    id="evtUndertaking"
                    type="checkbox"
                    className={`form-check-input ${
                      errors.undertakingAccepted ? "is-invalid" : ""
                    }`}
                    checked={form.undertakingAccepted}
                    onChange={(event) => {
                      const checked = event.target.checked;
                      setForm((prev) => ({
                        ...prev,
                        undertakingAccepted: checked,
                      }));
                      if (errors.undertakingAccepted) {
                        setErrors((prev) => ({ ...prev, undertakingAccepted: "" }));
                      }
                    }}
                  />
                  <label htmlFor="evtUndertaking" className="form-check-label small text-dark">
                    {EVENT_REGISTRATION_CONFIG.undertakingText}
                  </label>
                  {errors.undertakingAccepted && (
                    <div className="invalid-feedback d-block">
                      {errors.undertakingAccepted}
                    </div>
                  )}
                </div>

                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="submit"
                    className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                    data-cursor="link"
                  >
                    <Icon name="whatsapp" />
                    <span>Create &amp; Send on WhatsApp</span>
                    <Icon name="arrow-right" />
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary rounded-pill px-4 py-2 fw-semibold"
                    onClick={handleReset}
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
