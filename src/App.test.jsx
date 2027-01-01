import {
  render,
  screen,
  fireEvent,
  within,
} from "@testing-library/react";
import App from "./App.jsx";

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

test("renders and operates the interactive MRF console", () => {
  const { container } = renderApp("/");
  const mrfRoot = container.querySelector("#mrf-transformation");
  expect(mrfRoot).toBeInTheDocument();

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

test("PickUpYourWaste syncs URL ?stream=, 4-column bin selector, guidance, form, and BWG modal", async () => {
  renderApp("/pickup-your-waste?stream=dry");

  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();

  expect(screen.getByRole("button", { name: /Blue Dry/i })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  expect(screen.getByLabelText(/Waste Category/i)).toHaveValue("dry");

  fireEvent.click(screen.getByRole("button", { name: /Red Sanitary/i }));
  expect(screen.getByLabelText(/Waste Category/i)).toHaveValue("sanitary");
  expect(
    screen.getByRole("heading", { name: /Sanitary Waste: Should Be \/ Avoid Guide/i })
  ).toBeInTheDocument();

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
  expect(pickupUrl.searchParams.get("text")).toContain(
    "Address: Flat 402, Surat",
  );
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
