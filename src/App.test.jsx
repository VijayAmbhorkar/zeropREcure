import {
  render,
  screen,
  fireEvent,
  within,
} from "@testing-library/react";
import App from "./App.jsx";
import {
  AVAILABILITY_STATES,
  getAvailabilityMarkers,
  getAvailabilityMatrixRows,
} from "./data/availability.js";

beforeAll(() => {
  window.scrollTo = vi.fn();
  window.open = vi.fn();
  window.matchMedia =
    window.matchMedia ||
    function () {
      return {
        matches: false,
        addEventListener: () => {},
        removeEventListener: () => {},
      };
    };

  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class IntersectionObserver {
      constructor(callback) {
        this.callback = callback;
      }
      observe(target) {
        this.callback([{ isIntersecting: true, intersectionRatio: 1, target }]);
      }
      unobserve() {}
      disconnect() {}
    };
  }
});

beforeEach(() => {
  window.open.mockClear();
  window.history.replaceState({}, "", "/");
});

function renderApp(initialPath = "/") {
  window.history.replaceState({}, "", initialPath);
  return render(<App />);
}

test("navbar shows primary routes and updates the active pickup route", async () => {
  renderApp("/");
  const nav = screen.getByRole("navigation", { name: /Primary Navigation/i });
  const navScope = within(nav);

  expect(navScope.queryByRole("link", { name: /^Home$/i })).not.toBeInTheDocument();

  const wasteGuideLink = navScope.getByRole("link", { name: /^Waste Guide$/i });
  const pickupLink = navScope.getByRole("link", { name: /^PickUp Your Waste$/i });

  expect(wasteGuideLink).toHaveAttribute("href", "/");
  expect(wasteGuideLink).toHaveClass("active");
  expect(pickupLink).toHaveAttribute("href", "/pickup-your-waste");
  expect(pickupLink).not.toHaveClass("active");
  expect(navScope.getByRole("link", { name: /^Where Waste Goes$/i })).toBeInTheDocument();
  expect(navScope.getByRole("link", { name: /^Who We Are$/i })).toBeInTheDocument();

  fireEvent.click(pickupLink);
  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();

  expect(pickupLink).toHaveClass("active");
  expect(wasteGuideLink).not.toHaveClass("active");
});

test("renders pREcure hero heading, official logo, and all four bins with pickup links", () => {
  renderApp("/");
  expect(
    screen.getByRole("heading", { name: /Know Where Your Waste Goes/i })
  ).toBeInTheDocument();
  expect(
    screen.getByAltText(/pREcure official logo/i)
  ).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Wet Waste bin/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Dry Waste bin/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Sanitary Waste bin/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /General Waste bin/i })).toBeInTheDocument();

  expect(screen.getByRole("link", { name: /Schedule Wet Waste pickup/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=wet"
  );
  expect(screen.getByRole("link", { name: /Schedule Dry Waste pickup/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=dry"
  );
});

test("supports tap-to-sort, rejects wrong bin, completes all items, and resets", () => {
  renderApp("/");

  const bananaCard = screen.getByRole("button", { name: /Banana Peel/i });
  fireEvent.keyDown(bananaCard, { key: "Enter" });
  expect(screen.getByText(/Now select the correct dustbin/i)).toBeInTheDocument();

  const dryBin = screen.getByRole("button", { name: /Dry Waste bin/i });
  fireEvent.click(dryBin);
  expect(
    screen.getByText(/Not quite! Banana Peel does not go in Dry Waste/i)
  ).toBeInTheDocument();
  expect(screen.getByText(/Sorted: 0 \/ 6/i)).toBeInTheDocument();

  const wetBin = screen.getByRole("button", { name: /Wet Waste bin/i });
  fireEvent.click(wetBin);
  expect(screen.getByText(/Sorted: 1 \/ 6/i)).toBeInTheDocument();

  const pairs = [
    [/Plastic Bottle/i, /Dry Waste bin/i],
    [/Sanitary Pad/i, /Sanitary Waste bin/i],
    [/Used Light Bulb/i, /General Waste bin/i],
    [/Newspaper/i, /Dry Waste bin/i],
    [/Tea Bag/i, /Wet Waste bin/i],
  ];

  for (const [itemPattern, binPattern] of pairs) {
    fireEvent.keyDown(screen.getByRole("button", { name: itemPattern }), {
      key: "Enter",
    });
    fireEvent.click(screen.getByRole("button", { name: binPattern }));
  }

  expect(screen.getByText(/Great Job! You're Making a Difference\./i)).toBeInTheDocument();
  expect(screen.getByText(/Sorted: 6 \/ 6/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /Reset Sorting/i }));
  expect(screen.getByText(/Sorted: 0 \/ 6/i)).toBeInTheDocument();
});

test("renders all four waste journeys linking cleanly to /pickup-your-waste?stream=", () => {
  const { container } = renderApp("/");
  const journeyRoot = container.querySelector("#waste-journey");
  expect(journeyRoot).toBeInTheDocument();

  const journeyScope = within(journeyRoot);
  expect(journeyScope.getByRole("heading", { name: /^Wet Waste$/i })).toBeInTheDocument();
  expect(journeyScope.getByRole("heading", { name: /^Dry Waste$/i })).toBeInTheDocument();
  expect(journeyScope.getByRole("heading", { name: /^Sanitary Waste$/i })).toBeInTheDocument();
  expect(journeyScope.getByRole("heading", { name: /^General Waste$/i })).toBeInTheDocument();

  const pickupLinks = journeyScope.getAllByRole("link", { name: /PickUp Your Waste/i });
  expect(pickupLinks).toHaveLength(4);
  expect(pickupLinks[0]).toHaveAttribute("href", "/pickup-your-waste?stream=wet");
  expect(pickupLinks[1]).toHaveAttribute("href", "/pickup-your-waste?stream=dry");
  expect(pickupLinks[2]).toHaveAttribute("href", "/pickup-your-waste?stream=sanitary");
  expect(pickupLinks[3]).toHaveAttribute("href", "/pickup-your-waste?stream=general");
});

test("renders and operates the interactive MRF console without mrf-output-card", () => {
  const { container } = renderApp("/");
  const mrfRoot = container.querySelector("#mrf-transformation");
  expect(mrfRoot).toBeInTheDocument();
  expect(container.querySelector(".mrf-output-card")).not.toBeInTheDocument();
  expect(container.querySelector(".precure-cta-band")).not.toBeInTheDocument();

  const mrfScope = within(mrfRoot);
  expect(
    mrfScope.getByRole("heading", { name: /Inside the MRF: Where Waste Becomes Resources/i })
  ).toBeInTheDocument();

  fireEvent.click(mrfScope.getByRole("tab", { name: /Dry \/ Recyclable Waste/i }));
  fireEvent.click(
    mrfScope.getByRole("button", { name: /Stage 04: Magnetic & Optical Separation/i })
  );
  expect(
    mrfScope.getByRole("heading", { name: /Magnetic & Optical Separation/i })
  ).toBeInTheDocument();
});

test("renders Government Policy & Compliance section on Home and opens BWG Eligibility Modal", async () => {
  const { container } = renderApp("/");
  const policyRoot = container.querySelector("#government-policy");
  expect(policyRoot).toBeInTheDocument();

  const policyScope = within(policyRoot);
  expect(
    policyScope.getByRole("heading", { name: /Government Policy & Compliance/i })
  ).toBeInTheDocument();
  expect(
    policyScope.getByRole("link", { name: /Download SWM Rules PDF/i }),
  ).toHaveAttribute("href", "/docs/swm-rules-sample.pdf");
  expect(policyScope.getByRole("link", { name: /Download SWM Rules PDF/i })).toHaveAttribute(
    "download",
    "SWM-Rules-pREcure.pdf",
  );
  expect(policyScope.getByText(/20,000 m² and above/i)).toBeInTheDocument();
  expect(policyScope.getByText(/40,000 L\/day/i)).toBeInTheDocument();
  expect(policyScope.getByText(/100 kg\/day/i)).toBeInTheDocument();

  fireEvent.click(policyScope.getByRole("button", { name: /Check Eligibility/i }));
  const modal = screen.getByRole("dialog");
  expect(
    within(modal).getByRole("heading", {
      name: /Bulk Waste Generator \(BWG\) Eligibility Check/i,
    })
  ).toBeInTheDocument();

  fireEvent.change(within(modal).getByLabelText(/Daily Waste \(kg\/day\)/i), {
    target: { value: "120" },
  });
  expect(within(modal).getByText(/Bulk Waste Generator \(BWG\) Eligible/i)).toBeInTheDocument();

  fireEvent.click(within(modal).getByRole("button", { name: /Blue Dry/i }));
  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();
  expect(screen.getByLabelText(/Waste Category/i)).toHaveValue("dry");
  expect(screen.getByLabelText(/Quantity/i)).toHaveValue("100kg-plus");
});

test("PickUpYourWaste syncs URL ?stream=, replaces Slot with two-level BWG Category, removes Dispatch Proof, shows Stakeholders, 9 Facilities, and green-star Testimonials", async () => {
  renderApp("/pickup-your-waste?stream=dry");

  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();

  // Dispatch Proof section removed
  expect(
    screen.queryByText(/Real-Field Dispatch Proof & Weight Logs/i)
  ).not.toBeInTheDocument();

  // Slot dropdown removed; two-level BWG Category present
  expect(screen.queryByLabelText(/^Slot$/i)).not.toBeInTheDocument();
  const mainCatSelect = screen.getByLabelText(/Bulk Waste Generator Category/i);
  const subCatSelect = screen.getByLabelText(/Sub-Category \/ Entity Type/i);
  expect(mainCatSelect).toHaveValue("institutional");
  expect(subCatSelect).toHaveValue("School");

  fireEvent.change(mainCatSelect, { target: { value: "commercial" } });
  expect(subCatSelect).toHaveValue("Hotel / Restaurant / Banquet Hall");

  fireEvent.click(screen.getByRole("button", { name: /Red Sanitary/i }));
  expect(screen.getByLabelText(/Waste Category/i)).toHaveValue("sanitary");

  // 2-panel Stakeholders section
  expect(
    screen.getByRole("heading", { name: /Participation at a Glance/i })
  ).toBeInTheDocument();
  expect(screen.getByText(/States\/UTs/i)).toBeInTheDocument();
  expect(screen.getByText(/Active Participants/i)).toBeInTheDocument();

  // 9 active facilities only (excludes WtE, Incinerator Facility, Sanitary Landfill)
  expect(screen.getByRole("button", { name: /Register Refused Derived Fuel/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Register Waste Collection Agency/i })).toBeInTheDocument();
  expect(screen.queryByText(/Waste to Energy \(WtE\)/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Incinerator Facility/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/Sanitary Landfill/i)).not.toBeInTheDocument();

  // Green testimonial stars and navigation controls
  expect(document.querySelectorAll(".testimonial-star").length).toBeGreaterThan(0);
  expect(screen.getByRole("button", { name: /Previous testimonial/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Next testimonial/i })).toBeInTheDocument();

  // Submit pickup form with BWG Category & Entity Type
  fireEvent.change(screen.getByLabelText(/^Name$/i), {
    target: { value: "Asha Patil" },
  });
  fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp/i), {
    target: { value: "9876543210" },
  });
  fireEvent.change(screen.getByLabelText(/^Pin Code$/i), {
    target: { value: "395007" },
  });
  fireEvent.change(screen.getByLabelText(/^Address$/i), {
    target: { value: "Flat 402, Surat" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Confirm Sanitary PickUp/i }));

  expect(screen.getByText(/PickUp Request Logged/i)).toBeInTheDocument();
  expect(window.open).toHaveBeenCalledWith(
    expect.stringContaining("https://wa.me/916355540109?text="),
    "_blank",
    "noopener,noreferrer",
  );
  const pickupUrl = new URL(window.open.mock.calls[0][0]);
  expect(pickupUrl.searchParams.get("text")).toContain("BWG Category: Commercial");
  expect(pickupUrl.searchParams.get("text")).toContain(
    "Entity Type: Hotel / Restaurant / Banquet Hall"
  );
});

test("Register as Facility opens 2-step modal popup directly and submits via WhatsApp without OTP", async () => {
  renderApp("/pickup-your-waste");

  expect(
    await screen.findByRole("button", { name: /Register as Facility/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /Register as Facility/i }));
  const modal = screen.getByRole("dialog");
  expect(
    within(modal).getByRole("heading", { name: /Register Waste Processing Facility/i })
  ).toBeInTheDocument();

  // Step 1 -> select facility -> transitions to Step 2
  fireEvent.click(
    within(modal).getByRole("button", { name: /Material Recovery Facility \(MRF\)-cum-RDF/i })
  );
  expect(
    within(modal).getByRole("button", { name: /Back to Facility Selection/i })
  ).toBeInTheDocument();
  expect(within(modal).getByLabelText(/Facility Category \/ Type/i)).toHaveValue(
    "Material Recovery Facility (MRF)-cum-RDF"
  );
  expect(within(modal).queryByText(/OTP/i)).not.toBeInTheDocument();

  // Fill Step 2 form
  fireEvent.change(within(modal).getByLabelText(/Name of Organization \/ Entity/i), {
    target: { value: "Surat Green Recovery LLP" },
  });
  fireEvent.change(within(modal).getByLabelText(/Authorized Person/i), {
    target: { value: "Vikram Desai" },
  });
  fireEvent.change(within(modal).getByLabelText(/Designation/i), {
    target: { value: "Director" },
  });
  fireEvent.change(within(modal).getByLabelText(/WhatsApp \/ Mobile Number/i), {
    target: { value: "9876543210" },
  });
  fireEvent.change(within(modal).getByLabelText(/Email Address/i), {
    target: { value: "vikram@suratrecovery.in" },
  });
  fireEvent.change(within(modal).getByLabelText(/Pincode \/ Ward No/i), {
    target: { value: "395007" },
  });
  fireEvent.change(within(modal).getByLabelText(/Facility Address/i), {
    target: { value: "Plot 18, GIDC Sachin, Surat, Gujarat" },
  });

  fireEvent.click(within(modal).getByRole("button", { name: /Send to WhatsApp/i }));
  expect(window.open).toHaveBeenCalledWith(
    expect.stringContaining("https://wa.me/916355540109?text="),
    "_blank",
    "noopener,noreferrer",
  );
  const url = new URL(window.open.mock.calls[0][0]);
  expect(url.searchParams.get("text")).toContain("Surat Green Recovery LLP");
  expect(url.searchParams.get("text")).toContain("Material Recovery Facility (MRF)-cum-RDF");
});

test("Event Registration route compiles all 4 sections and submits via WhatsApp", async () => {
  renderApp("/pickup-your-waste");

  const registerEventLink = await screen.findByRole("link", {
    name: /Register Your Event/i,
  });
  expect(registerEventLink).toHaveAttribute("href", "/event-registration");

  fireEvent.click(registerEventLink);
  expect(
    await screen.findByRole(
      "heading",
      { name: /Event Waste Intimation & Registration/i },
      { timeout: 4000 },
    )
  ).toBeInTheDocument();
  expect(screen.getByText(/100\+ GATHERING NOTICE/i)).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText(/Event Start Date & Time/i), {
    target: { value: "2027-02-10T09:00" },
  });
  fireEvent.change(screen.getByLabelText(/Event End Date & Time/i), {
    target: { value: "2027-02-10T18:00" },
  });
  fireEvent.change(screen.getByLabelText(/Event Name/i), {
    target: { value: "Annual Surat Trade Expo 2027" },
  });
  fireEvent.change(screen.getByLabelText(/Event Venue \/ Location Name/i), {
    target: { value: "SIECC Sarsana Dome" },
  });
  fireEvent.change(screen.getByLabelText(/Full Address \(Surat, Gujarat\)/i), {
    target: { value: "Althan-Sarsana Road, Surat, Gujarat" },
  });
  fireEvent.change(screen.getByLabelText(/^Pincode/i), {
    target: { value: "395007" },
  });
  fireEvent.change(screen.getByLabelText(/Expected Attendees \/ Visitors/i), {
    target: { value: "1200" },
  });
  fireEvent.change(screen.getByLabelText(/Authorized Person Name/i), {
    target: { value: "Priya Mehta" },
  });
  fireEvent.change(screen.getByLabelText(/Mobile \/ WhatsApp Number/i), {
    target: { value: "9876543210" },
  });
  fireEvent.change(screen.getByLabelText(/Email Address/i), {
    target: { value: "priya@tradeexpo.in" },
  });
  fireEvent.click(screen.getByRole("checkbox", { name: /I hereby declare/i }));
  fireEvent.click(screen.getByRole("button", { name: /Create & Send on WhatsApp/i }));

  expect(window.open).toHaveBeenCalledWith(
    expect.stringContaining("https://wa.me/916355540109?text="),
    "_blank",
    "noopener,noreferrer",
  );
  const evtUrl = new URL(window.open.mock.calls[0][0]);
  expect(evtUrl.searchParams.get("text")).toContain("Annual Surat Trade Expo 2027");
  expect(evtUrl.searchParams.get("text")).toContain("SIECC Sarsana Dome");
});

test("footer displays Surat contact information, a map, social links, and navigation", async () => {
  renderApp("/");
  const footer = screen.getByRole("contentinfo");
  const footerScope = within(footer);

  expect(footerScope.getByText("info@precure.in")).toBeInTheDocument();
  expect(footerScope.getByText("6355540109")).toBeInTheDocument();
  expect(
    footerScope.getByRole("heading", { name: "Surat, Gujarat" }),
  ).toBeInTheDocument();
  expect(
    footerScope.getByTitle("Map showing Surat, Gujarat, India"),
  ).toHaveAttribute("loading", "lazy");
  expect(
    footerScope.getByRole("link", { name: /LinkedIn/i })
  ).toHaveAttribute("rel", "noopener noreferrer");

  fireEvent.click(screen.getAllByRole("link", { name: /^Where Waste Goes$/i })[0]);
  expect(
    await screen.findByRole("heading", { name: /Where Your Waste Goes/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: /^Who We Are$/i })[0]);
  expect(
    await screen.findByRole("heading", {
      name: /Pioneering Sustainable Waste Management in Surat/i,
    })
  ).toBeInTheDocument();

  fireEvent.click(
    footerScope.getByRole("link", { name: /Green Bin — Wet & Organic Waste/i })
  );
  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/pickup-your-waste");
  expect(window.location.search).toBe("?stream=wet");
});

test("redirects legacy and unknown routes cleanly", async () => {
  renderApp("/not-a-route");
  expect(
    await screen.findByRole("heading", { name: /Know Where Your Waste Goes/i })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/");

  renderApp("/waste-guide");
  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/pickup-your-waste");
});

test("Who We Are enquiry validates contact details and submits the full enquiry through WhatsApp", async () => {
  renderApp("/about");
  expect(
    await screen.findByRole("heading", {
      name: /Pioneering Sustainable Waste Management in Surat/i,
    }),
  ).toBeInTheDocument();
  expect(document.title).toContain("Who We Are");
  expect(document.title).toContain("Surat");
  const firstFaqButton = screen.getByRole("button", {
    name: /How does QR-tracked pickup work/i,
  });
  expect(firstFaqButton).toHaveAttribute("data-bs-toggle", "collapse");
  expect(firstFaqButton).toHaveAttribute("aria-expanded", "true");
  const campaignVideo = document.querySelector(".campaign-card__video");
  expect(campaignVideo).toHaveAttribute("controls");
  expect(campaignVideo).toHaveAttribute("preload", "metadata");
  expect(campaignVideo).toHaveAttribute("poster", "/media/recovery-preview.webp");
  expect(campaignVideo.querySelector("source")).toHaveAttribute("type", "video/mp4");
  expect(campaignVideo.querySelector("track")).toHaveAttribute("kind", "captions");

  // Verify smart video play/pause handlers do not throw and pause/resume smoothly
  fireEvent.play(campaignVideo);
  fireEvent.pause(campaignVideo);
  fireEvent.ended(campaignVideo);

  // Verify shared SliderNavButtons match TestimonialsSection across both Who We Are carousels
  const prevButtons = screen.getAllByRole("button", { name: /^Previous slide$/i });
  const nextButtons = screen.getAllByRole("button", { name: /^Next slide$/i });
  expect(prevButtons).toHaveLength(2);
  expect(nextButtons).toHaveLength(2);
  prevButtons.forEach((btn) => expect(btn).toHaveClass("precure-slider-nav__btn"));
  nextButtons.forEach((btn) => expect(btn).toHaveClass("precure-slider-nav__btn"));

  fireEvent.change(screen.getByLabelText(/Full Name/i), {
    target: { value: "Asha Patil" },
  });
  fireEvent.change(screen.getByLabelText(/Phone or Email/i), {
    target: { value: "not-an-email" },
  });
  fireEvent.change(screen.getByLabelText(/Message/i), {
    target: { value: "Please arrange a school workshop." },
  });
  fireEvent.click(screen.getByRole("button", { name: /Send Enquiry/i }));
  expect(screen.getByRole("alert")).toHaveTextContent(/Enter a valid Indian mobile number or email/i);
  expect(window.open).not.toHaveBeenCalled();

  fireEvent.change(screen.getByLabelText(/Phone or Email/i), {
    target: { value: "asha@example.in" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Send Enquiry/i }));
  expect(window.open).toHaveBeenCalledWith(
    expect.stringContaining("https://wa.me/916355540109?text="),
    "_blank",
    "noopener,noreferrer",
  );
  const enquiryUrl = new URL(window.open.mock.calls[0][0]);
  const enquiryMessage = enquiryUrl.searchParams.get("text");
  expect(enquiryMessage).toContain("Full Name: Asha Patil");
  expect(enquiryMessage).toContain("Message: Please arrange a school workshop.");
});

test("Where Waste Goes removes stream filter tabs, renders 4 clean cards, Regional Availability Map + Matrix, and Zero Waste Movement CTA", async () => {
  renderApp("/where-waste-goes");

  expect(
    await screen.findByRole("heading", { name: /Where Your Waste Goes/i })
  ).toBeInTheDocument();

  // Filter tabs removed
  expect(screen.queryByRole("button", { name: /All 4 Streams/i })).not.toBeInTheDocument();

  // 4 clean stream cards with PickUp links
  expect(screen.getByRole("link", { name: /PickUp Wet Waste/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=wet"
  );
  expect(screen.getByRole("link", { name: /PickUp Dry Waste/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=dry"
  );
  expect(screen.getByRole("link", { name: /PickUp Sanitary Waste/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=sanitary"
  );
  expect(screen.getByRole("link", { name: /PickUp General Waste/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=general"
  );

  // Interactive Regional Availability Map & State x Stream Matrix
  expect(
    screen.getByRole("heading", { name: /Regional Availability Map & Matrix/i })
  ).toBeInTheDocument();
  expect(
    screen.getByLabelText(/pREcure India regional service availability map/i)
  ).toBeInTheDocument();

  // Verify light-editorial SVG fills are explicitly applied on map paths (never black default)
  const mapPaths = document.querySelectorAll(".rsm-geography");
  expect(mapPaths.length).toBe(36);
  const gujaratPath = screen.getByLabelText(/Gujarat: Active/i);
  expect(gujaratPath).toHaveAttribute("fill", "#dcfce7");
  expect(gujaratPath).toHaveAttribute("stroke", "#16a34a");
  const rajasthanPath = screen.getByLabelText(/Rajasthan: Upcoming/i);
  expect(rajasthanPath).toHaveAttribute("fill", "#e0f2fe");
  expect(rajasthanPath).toHaveAttribute("stroke", "#0284c7");
  expect(mapPaths[0]).toHaveAttribute("stroke-width");

  const table = screen.getByRole("table");
  expect(within(table).getByText("Surat")).toBeInTheDocument();
  expect(within(table).getByText("Mumbai")).toBeInTheDocument();
  expect(within(table).getByText("Jaipur")).toBeInTheDocument();

  // State filter pill filters matrix rows cleanly
  fireEvent.click(screen.getByRole("button", { name: /Gujarat · Active/i }));
  expect(within(table).getByText("Surat")).toBeInTheDocument();
  expect(within(table).queryByText("Mumbai")).not.toBeInTheDocument();
  expect(within(table).queryByText("Jaipur")).not.toBeInTheDocument();

  // Zero Waste Movement banner links externally
  const movementLink = screen.getByRole("link", {
    name: /Visit ZERO WASTE MOVEMENT/i,
  });
  expect(movementLink).toHaveAttribute("target", "_blank");
  expect(movementLink).toHaveAttribute("rel", "noopener noreferrer");
});

test("availability config supports allCitiesActive state-wide toggle without city marker clutter", () => {
  const gujaratOriginal = AVAILABILITY_STATES.find((s) => s.id === "gujarat");
  expect(gujaratOriginal.allCitiesActive).toBe(false);
  expect(
    getAvailabilityMarkers("gujarat").map((m) => m.name)
  ).toEqual(["Surat", "Ahmedabad", "Navsari"]);

  // Toggle allCitiesActive temporarily to verify single state-level row and 0 city markers
  gujaratOriginal.allCitiesActive = true;
  try {
    expect(getAvailabilityMarkers("gujarat")).toHaveLength(0);
    const rows = getAvailabilityMatrixRows("gujarat");
    expect(rows).toHaveLength(1);
    expect(rows[0].city).toBe("All Cities Active");
    expect(rows[0].isAllCities).toBe(true);
  } finally {
    gujaratOriginal.allCitiesActive = false;
  }
});
