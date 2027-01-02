import { useState } from "react";
import Icon from "../common/Icon";
import { BWG_MAIN_CATEGORIES } from "../../data/siteConfig";
import { openWhatsApp } from "../../utils/whatsapp";

const DEFAULT_MAIN_CAT = BWG_MAIN_CATEGORIES[0];

const INITIAL_FORM = {
  name: "",
  phone: "",
  address: "",
  pincode: "",
  mainCategory: DEFAULT_MAIN_CAT.id,
  subCategory: DEFAULT_MAIN_CAT.subCategories[0],
};

function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  return digits;
}

export default function PickupScheduleForm({
  streams,
  selectedStream,
  quantity,
  quantityOptions,
  onChangeStream,
  onChangeQuantity,
  onOpenEligibility,
}) {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [bookingRef, setBookingRef] = useState(null);

  const activeMainCategory =
    BWG_MAIN_CATEGORIES.find((cat) => cat.id === formValues.mainCategory) ||
    BWG_MAIN_CATEGORIES[0];

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleMainCategoryChange = (event) => {
    const nextMainId = event.target.value;
    const matchedMain =
      BWG_MAIN_CATEGORIES.find((cat) => cat.id === nextMainId) ||
      BWG_MAIN_CATEGORIES[0];
    setFormValues((prev) => ({
      ...prev,
      mainCategory: matchedMain.id,
      subCategory: matchedMain.subCategories[0],
    }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formValues.name.trim() || formValues.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name or society representative name.";
    }
    const cleanPhone = normalizePhone(formValues.phone);
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile or WhatsApp number.";
    }
    if (!formValues.address.trim() || formValues.address.trim().length < 8) {
      nextErrors.address = "Enter complete street, apartment/society name, and landmark.";
    }
    if (!/^\d{6}$/.test(formValues.pincode.trim())) {
      nextErrors.pincode = "Enter a valid 6-digit Pin Code.";
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const quantityObj =
      quantityOptions.find((opt) => opt.value === quantity) || quantityOptions[0];

    const generatedRef = `PRC-${selectedStream.shortLabel.toUpperCase().slice(0, 3)}-${Math.floor(
      100000 + Math.random() * 900000
    )}`;

    setBookingRef({
      id: generatedRef,
      name: formValues.name.trim(),
      phone: normalizePhone(formValues.phone),
      address: formValues.address.trim(),
      pincode: formValues.pincode.trim(),
      streamName: selectedStream.name,
      streamBadge: selectedStream.badge,
      quantityLabel: quantityObj.label,
      mainCategoryLabel: activeMainCategory.label,
      subCategoryLabel: formValues.subCategory,
    });

    openWhatsApp(
      {
        Name: formValues.name.trim(),
        Phone: `+91 ${normalizePhone(formValues.phone)}`,
        Address: formValues.address.trim(),
        "Pin Code": formValues.pincode.trim(),
        "Waste Stream": selectedStream.name,
        Quantity: quantityObj.label,
        "BWG Category": activeMainCategory.label,
        "Entity Type": formValues.subCategory,
        "Request Reference": generatedRef,
      },
      "Pickup Request",
    );
  };

  const handleReset = () => {
    setBookingRef(null);
    setFormValues(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div
      className="pickup-form-card"
      style={{
        "--stream-accent": selectedStream.accentColor,
        "--stream-soft": selectedStream.softBg,
      }}
    >
      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
        <div>
          <span className="section-eyebrow mb-1">Step 2 &middot; Book Collection</span>
          <h2 className="h4 fw-bold mb-0">Schedule Your PickUp</h2>
        </div>
        <span
          className="waste-bin-badge mb-0"
          style={{
            backgroundColor: selectedStream.softBg,
            color: selectedStream.accentColor,
          }}
        >
          {selectedStream.selectorLabel}
        </span>
      </div>

      {bookingRef ? (
        <div className="p-3 rounded-4 bg-light border" role="status" aria-live="polite">
          <div className="d-flex align-items-center gap-2 text-success fw-bold mb-2">
            <Icon name="patch-check" className="fs-5" />
            <span>PickUp Request Logged ({bookingRef.id})</span>
          </div>
          <p className="small text-muted mb-3">
            Keep your <strong>{bookingRef.streamName}</strong> bin ready for QR scanning
            at your premises.
          </p>
          <dl className="row small mb-3 g-2">
            <dt className="col-5 text-muted">Coordinator</dt>
            <dd className="col-7 mb-0 fw-semibold">
              {bookingRef.name} (+91 {bookingRef.phone})
            </dd>
            <dt className="col-5 text-muted">Stream</dt>
            <dd className="col-7 mb-0 fw-semibold">{bookingRef.streamBadge}</dd>
            <dt className="col-5 text-muted">Quantity</dt>
            <dd className="col-7 mb-0 fw-semibold">{bookingRef.quantityLabel}</dd>
            <dt className="col-5 text-muted">BWG Category</dt>
            <dd className="col-7 mb-0 fw-semibold">
              {bookingRef.mainCategoryLabel} &mdash; {bookingRef.subCategoryLabel}
            </dd>
            <dt className="col-5 text-muted">Location</dt>
            <dd className="col-7 mb-0">
              {bookingRef.address}, {bookingRef.pincode}
            </dd>
          </dl>
          <button
            type="button"
            className="btn btn-outline-dark rounded-pill w-100 fw-semibold"
            onClick={handleReset}
            data-cursor="link"
          >
            Schedule Another PickUp
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-12">
              <label htmlFor="pickupName" className="form-label small fw-semibold mb-1">
                Name
              </label>
              <input
                id="pickupName"
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="Resident or society coordinator name"
                value={formValues.name}
                onChange={handleFieldChange("name")}
                required
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            <div className="col-12 col-sm-7">
              <label htmlFor="pickupPhone" className="form-label small fw-semibold mb-1">
                Phone / WhatsApp
              </label>
              <input
                id="pickupPhone"
                type="tel"
                inputMode="numeric"
                className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                placeholder="10-digit WhatsApp number"
                value={formValues.phone}
                onChange={handleFieldChange("phone")}
                required
              />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
            </div>

            <div className="col-12 col-sm-5">
              <label htmlFor="pickupPincode" className="form-label small fw-semibold mb-1">
                Pin Code
              </label>
              <input
                id="pickupPincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                className={`form-control ${errors.pincode ? "is-invalid" : ""}`}
                placeholder="e.g. 395007"
                value={formValues.pincode}
                onChange={handleFieldChange("pincode")}
                required
              />
              {errors.pincode && <div className="invalid-feedback">{errors.pincode}</div>}
            </div>

            <div className="col-12">
              <label htmlFor="pickupAddress" className="form-label small fw-semibold mb-1">
                Address
              </label>
              <textarea
                id="pickupAddress"
                rows={2}
                className={`form-control ${errors.address ? "is-invalid" : ""}`}
                placeholder="Flat / Society Name, Road, Landmark, Surat"
                value={formValues.address}
                onChange={handleFieldChange("address")}
                required
              />
              {errors.address && <div className="invalid-feedback">{errors.address}</div>}
            </div>

            <div className="col-12 col-sm-6">
              <label htmlFor="pickupCategory" className="form-label small fw-semibold mb-1">
                Waste Category
              </label>
              <select
                id="pickupCategory"
                className="form-select"
                value={selectedStream.id}
                onChange={(event) => onChangeStream(event.target.value)}
              >
                {streams.map((stream) => (
                  <option key={stream.id} value={stream.id}>
                    {stream.name} ({stream.selectorLabel})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-sm-6">
              <label htmlFor="pickupQuantity" className="form-label small fw-semibold mb-1">
                Quantity
              </label>
              <select
                id="pickupQuantity"
                className="form-select"
                value={quantity}
                onChange={(event) => onChangeQuantity(event.target.value)}
              >
                {quantityOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-sm-6">
              <label htmlFor="pickupBwgCategory" className="form-label small fw-semibold mb-1">
                Bulk Waste Generator Category
              </label>
              <select
                id="pickupBwgCategory"
                className="form-select"
                value={formValues.mainCategory}
                onChange={handleMainCategoryChange}
              >
                {BWG_MAIN_CATEGORIES.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-sm-6">
              <label htmlFor="pickupEntityType" className="form-label small fw-semibold mb-1">
                Sub-Category / Entity Type
              </label>
              <select
                id="pickupEntityType"
                className="form-select"
                value={formValues.subCategory}
                onChange={handleFieldChange("subCategory")}
              >
                {activeMainCategory.subCategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            {quantity === "100kg-plus" && (
              <div className="col-12">
                <div className="alert alert-success py-2 px-3 small mb-0 d-flex align-items-center justify-content-between gap-2">
                  <span>100+ kg/day qualifies under BWG criteria.</span>
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 fw-bold text-success text-decoration-underline"
                    onClick={onOpenEligibility}
                  >
                    Open BWG Check
                  </button>
                </div>
              </div>
            )}

            <div className="col-12 pt-1">
              <button
                type="submit"
                className="btn pickup-submit-btn w-100 d-inline-flex align-items-center justify-content-center gap-2"
                data-cursor="link"
              >
                <span>Confirm {selectedStream.shortLabel} PickUp</span>
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
