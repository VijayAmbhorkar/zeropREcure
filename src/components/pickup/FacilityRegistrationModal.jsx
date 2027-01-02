import { useEffect, useRef, useState } from "react";
import { ACTIVE_FACILITIES, BRAND_INFO } from "../../data/siteConfig";
import { openWhatsApp } from "../../utils/whatsapp";
import Icon from "../common/Icon";

const INITIAL_DETAILS = {
  organization: "",
  authorizedPerson: "",
  designation: "",
  phone: "",
  email: "",
  city: "Surat, Gujarat",
  pincode: "",
  address: "",
};

function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export default function FacilityRegistrationModal({
  isOpen,
  initialFacility,
  onClose,
}) {
  const [step, setStep] = useState(1);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [details, setDetails] = useState(INITIAL_DETAILS);
  const [errors, setErrors] = useState({});
  const [submittedRef, setSubmittedRef] = useState(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    if (initialFacility) {
      setSelectedFacility(initialFacility);
      setStep(2);
    } else {
      setSelectedFacility(null);
      setStep(1);
    }
    setErrors({});
    setSubmittedRef(null);
  }, [isOpen, initialFacility]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectFacility = (facility) => {
    setSelectedFacility(facility);
    setStep(2);
    setErrors({});
  };

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setDetails((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const next = {};
    if (!details.organization.trim()) {
      next.organization = "Enter organization or entity name.";
    }
    if (!details.authorizedPerson.trim()) {
      next.authorizedPerson = "Enter authorized person name.";
    }
    if (!details.designation.trim()) {
      next.designation = "Enter designation.";
    }
    const cleanPhone = normalizePhone(details.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      next.phone = "Enter a valid 10-digit WhatsApp / mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!details.city.trim()) {
      next.city = "Enter city / district.";
    }
    if (!details.pincode.trim()) {
      next.pincode = "Enter pincode or ward number.";
    }
    if (!details.address.trim() || details.address.trim().length < 6) {
      next.address = "Enter complete facility address.";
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

    const refCode = `FAC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);

    openWhatsApp(
      {
        "Registration Reference": refCode,
        "Facility Category / Type": selectedFacility?.name || "",
        "Name of Organization / Entity": details.organization.trim(),
        "Authorized Person": details.authorizedPerson.trim(),
        Designation: details.designation.trim(),
        "WhatsApp / Mobile Number": `+91 ${normalizePhone(details.phone)}`,
        "Email Address": details.email.trim(),
        "City / District": details.city.trim(),
        "Pincode / Ward No.": details.pincode.trim(),
        "Facility Address": details.address.trim(),
      },
      "Facility Registration",
    );
  };

  const handleClose = () => {
    setDetails(INITIAL_DETAILS);
    setSubmittedRef(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="pickup-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <div
        className="pickup-modal-dialog pickup-modal-dialog--wide"
        role="dialog"
        aria-modal="true"
        aria-labelledby="facility-modal-title"
      >
        {/* Header */}
        <div className="d-flex align-items-start justify-content-between gap-3 pb-3 mb-3 border-bottom">
          <div>
            <span className="section-eyebrow mb-2">
              {BRAND_INFO.shortName} &middot; {BRAND_INFO.region}
            </span>
            <h2 id="facility-modal-title" className="h4 fw-bold mb-1">
              Register Waste Processing Facility
            </h2>
            <p className="small text-muted mb-0">
              Official facility registration under pREcure Surat operations.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="btn-close mt-1"
            aria-label="Close facility registration modal"
            onClick={handleClose}
          />
        </div>

        {/* Step Indicator */}
        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
          <span
            className={`badge rounded-pill px-3 py-2 ${
              step === 1 ? "text-bg-success" : "text-bg-light border text-dark"
            }`}
          >
            1. Select Facility Type
          </span>
          <Icon name="arrow-right" className="text-muted" />
          <span
            className={`badge rounded-pill px-3 py-2 ${
              step === 2 ? "text-bg-primary" : "text-bg-light border text-muted"
            }`}
          >
            2. Facility Details &amp; Registration
          </span>
        </div>

        {/* Step 1: Select 1 of 9 Active Facilities */}
        {step === 1 ? (
          <div>
            <p className="small text-muted mb-3">
              Choose one of the 9 active pREcure waste processing &amp; disposal facility
              types to proceed:
            </p>
            <div className="row g-2 g-md-3">
              {ACTIVE_FACILITIES.map((facility) => {
                const isSelected = selectedFacility?.id === facility.id;
                return (
                  <div className="col-12 col-sm-6 col-md-4 d-flex" key={facility.id}>
                    <button
                      type="button"
                      className={`facility-modal-choice ${isSelected ? "is-selected" : ""}`}
                      style={{
                        "--facility-accent": facility.accentColor,
                        "--facility-soft": facility.softBg,
                      }}
                      onClick={() => handleSelectFacility(facility)}
                    >
                      <span
                        className="facility-card__icon"
                        style={{
                          width: "34px",
                          height: "34px",
                          fontSize: "1rem",
                        }}
                        aria-hidden="true"
                      >
                        <Icon name={facility.icon} />
                      </span>
                      <span className="fw-bold small text-dark">{facility.name}</span>
                      <span className="text-muted" style={{ fontSize: "var(--fs-micro)" }}>
                        {facility.description}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Step 2: Facility Registration Form */
          <div>
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary rounded-pill d-inline-flex align-items-center gap-1 fw-semibold"
                onClick={() => {
                  setStep(1);
                  setSubmittedRef(null);
                }}
              >
                <Icon name="arrow-left" />
                <span>Back to Facility Selection</span>
              </button>

              {selectedFacility && (
                <span className="badge rounded-pill text-bg-success bg-opacity-10 text-success border border-success-subtle px-3 py-2">
                  Selected Facility: {selectedFacility.name}
                </span>
              )}
            </div>

            {submittedRef ? (
              <div className="p-3 rounded-4 bg-light border mb-3" role="status" aria-live="polite">
                <div className="d-flex align-items-center gap-2 text-success fw-bold mb-1">
                  <Icon name="patch-check" />
                  <span>Facility Registration Prepared ({submittedRef})</span>
                </div>
                <p className="small text-muted mb-3">
                  All details for <strong>{details.organization}</strong> (
                  {selectedFacility?.name}) have been formatted for WhatsApp submission to
                  pREcure Surat Desk.
                </p>
                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-dark rounded-pill px-4 fw-semibold"
                    onClick={handleClose}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="facOrgName" className="form-label small fw-semibold mb-1">
                      Name of Organization / Entity *
                    </label>
                    <input
                      id="facOrgName"
                      type="text"
                      className={`form-control ${errors.organization ? "is-invalid" : ""}`}
                      placeholder="Enter organization or company name"
                      value={details.organization}
                      onChange={handleFieldChange("organization")}
                      required
                    />
                    {errors.organization && (
                      <div className="invalid-feedback">{errors.organization}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="facTypeLocked" className="form-label small fw-semibold mb-1">
                      Facility Category / Type *
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light" aria-hidden="true">
                        <Icon name="lock" className="text-muted" />
                      </span>
                      <input
                        id="facTypeLocked"
                        type="text"
                        className="form-control bg-light"
                        value={selectedFacility?.name || ""}
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="facPerson" className="form-label small fw-semibold mb-1">
                      Authorized Person *
                    </label>
                    <input
                      id="facPerson"
                      type="text"
                      className={`form-control ${errors.authorizedPerson ? "is-invalid" : ""}`}
                      placeholder="Full name of authorized person"
                      value={details.authorizedPerson}
                      onChange={handleFieldChange("authorizedPerson")}
                      required
                    />
                    {errors.authorizedPerson && (
                      <div className="invalid-feedback">{errors.authorizedPerson}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="facDesignation" className="form-label small fw-semibold mb-1">
                      Designation *
                    </label>
                    <input
                      id="facDesignation"
                      type="text"
                      className={`form-control ${errors.designation ? "is-invalid" : ""}`}
                      placeholder="e.g. Director, Facility Manager"
                      value={details.designation}
                      onChange={handleFieldChange("designation")}
                      required
                    />
                    {errors.designation && (
                      <div className="invalid-feedback">{errors.designation}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="facPhone" className="form-label small fw-semibold mb-1">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      id="facPhone"
                      type="tel"
                      inputMode="numeric"
                      className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                      placeholder="10-digit WhatsApp / mobile number"
                      value={details.phone}
                      onChange={handleFieldChange("phone")}
                      required
                    />
                    {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="facEmail" className="form-label small fw-semibold mb-1">
                      Email Address *
                    </label>
                    <input
                      id="facEmail"
                      type="email"
                      className={`form-control ${errors.email ? "is-invalid" : ""}`}
                      placeholder="name@organization.in"
                      value={details.email}
                      onChange={handleFieldChange("email")}
                      required
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="facCity" className="form-label small fw-semibold mb-1">
                      City / District *
                    </label>
                    <input
                      id="facCity"
                      type="text"
                      className={`form-control ${errors.city ? "is-invalid" : ""}`}
                      value={details.city}
                      onChange={handleFieldChange("city")}
                      required
                    />
                    {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                  </div>

                  <div className="col-12 col-md-6">
                    <label htmlFor="facPincode" className="form-label small fw-semibold mb-1">
                      Pincode / Ward No. *
                    </label>
                    <input
                      id="facPincode"
                      type="text"
                      className={`form-control ${errors.pincode ? "is-invalid" : ""}`}
                      placeholder="e.g. 395007"
                      value={details.pincode}
                      onChange={handleFieldChange("pincode")}
                      required
                    />
                    {errors.pincode && (
                      <div className="invalid-feedback">{errors.pincode}</div>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="facAddress" className="form-label small fw-semibold mb-1">
                      Facility Address *
                    </label>
                    <textarea
                      id="facAddress"
                      rows={2}
                      className={`form-control ${errors.address ? "is-invalid" : ""}`}
                      placeholder="Complete site / facility address in Surat, Gujarat"
                      value={details.address}
                      onChange={handleFieldChange("address")}
                      required
                    />
                    {errors.address && (
                      <div className="invalid-feedback">{errors.address}</div>
                    )}
                  </div>

                  <div className="col-12 d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
                    <span className="small text-muted">
                      No page redirect &middot; Directly registers with pREcure Surat Desk.
                    </span>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn btn-outline-secondary rounded-pill px-3 fw-semibold"
                        onClick={handleClose}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-success rounded-pill px-4 fw-semibold d-inline-flex align-items-center gap-2"
                      >
                        <Icon name="whatsapp" />
                        <span>Send to WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
