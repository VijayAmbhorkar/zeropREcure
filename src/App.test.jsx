import {
  render,
  screen,
  fireEvent,
  within,
} from "@testing-library/react";
import App from "./App.jsx";

beforeAll(() => {
  window.scrollTo = vi.fn();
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
  window.history.replaceState({}, "", "/");
});

function renderApp(initialPath = "/") {
  window.history.replaceState({}, "", initialPath);
  return render(<App />);
}

test("navbar removes Home link, sets Waste Guide active at /, and handles PickUp Your Waste active state cleanly", async () => {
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
  expect(navScope.getByRole("link", { name: /^About pREcure$/i })).toBeInTheDocument();
  expect(navScope.getByRole("link", { name: /^Contact$/i })).toBeInTheDocument();
  expect(navScope.getByRole("link", { name: /^Track Waste$/i })).toHaveAttribute(
    "href",
    "/where-waste-goes"
  );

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
  expect(screen.getByAltText(/pREcure by Zero Waste India Management/i)).toBeInTheDocument();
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

  expect(journeyScope.getByAltText(/green garbage collection truck/i)).toBeInTheDocument();
  expect(journeyScope.getByAltText(/blue garbage collection truck/i)).toBeInTheDocument();
  expect(journeyScope.getByAltText(/red garbage collection truck/i)).toBeInTheDocument();
  expect(journeyScope.getByAltText(/black garbage collection truck/i)).toBeInTheDocument();

  const pickupLinks = journeyScope.getAllByRole("link", { name: /PickUp Your Waste/i });
  expect(pickupLinks).toHaveLength(4);
  expect(pickupLinks[0]).toHaveAttribute("href", "/pickup-your-waste?stream=wet");
  expect(pickupLinks[1]).toHaveAttribute("href", "/pickup-your-waste?stream=dry");
  expect(pickupLinks[2]).toHaveAttribute("href", "/pickup-your-waste?stream=sanitary");
  expect(pickupLinks[3]).toHaveAttribute("href", "/pickup-your-waste?stream=general");
});

test("renders interactive MRF console passing ?stream= cleanly to both PickUp and WhereWasteGoes", () => {
  const { container } = renderApp("/");
  const mrfRoot = container.querySelector("#mrf-transformation");
  expect(mrfRoot).toBeInTheDocument();

  const mrfScope = within(mrfRoot);
  expect(
    mrfScope.getByRole("heading", { name: /Inside the MRF: Where Waste Becomes Resources/i })
  ).toBeInTheDocument();

  expect(mrfScope.getByRole("link", { name: /PickUp Wet Waste/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=wet"
  );
  expect(mrfScope.getByRole("link", { name: /Explore the Full Process/i })).toHaveAttribute(
    "href",
    "/where-waste-goes?stream=wet"
  );

  fireEvent.click(mrfScope.getByRole("tab", { name: /Dry \/ Recyclable Waste/i }));
  expect(mrfScope.getByRole("link", { name: /PickUp Dry Waste/i })).toHaveAttribute(
    "href",
    "/pickup-your-waste?stream=dry"
  );
  expect(mrfScope.getByRole("link", { name: /Explore the Full Process/i })).toHaveAttribute(
    "href",
    "/where-waste-goes?stream=dry"
  );

  fireEvent.click(
    mrfScope.getByRole("button", { name: /Stage 04: Magnetic & Optical Separation/i })
  );
  expect(
    mrfScope.getByRole("heading", { name: /Magnetic & Optical Separation/i })
  ).toBeInTheDocument();
});

test("PickUpYourWaste syncs URL ?stream=, 4-column bin selector, guidance, form, and BWG modal", async () => {
  renderApp("/pickup-your-waste?stream=dry");

  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();

  const dryOptionBtn = screen.getByRole("button", { name: /Blue Dry/i });
  expect(dryOptionBtn).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByLabelText(/Waste Category/i)).toHaveValue("dry");

  // Click Red Sanitary bin selector -> syncs guidance and form Waste Category
  fireEvent.click(screen.getByRole("button", { name: /Red Sanitary/i }));
  expect(screen.getByLabelText(/Waste Category/i)).toHaveValue("sanitary");
  expect(
    screen.getByRole("heading", { name: /Sanitary Waste: Should Be \/ Avoid Guide/i })
  ).toBeInTheDocument();

  // Open Check Eligibility modal and test BWG threshold evaluation
  fireEvent.click(screen.getAllByRole("button", { name: /Check Eligibility/i })[0]);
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

  // Apply stream from modal -> selects Charcoal General & sets BWG quantity
  fireEvent.click(within(modal).getByRole("button", { name: /Charcoal General/i }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByLabelText(/Waste Category/i)).toHaveValue("general");
  expect(screen.getByLabelText(/Quantity/i)).toHaveValue("100kg-plus");

  // Fill and submit Pickup Scheduling Form
  fireEvent.change(screen.getByLabelText(/^Name$/i), {
    target: { value: "Asha Patil" },
  });
  fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp/i), {
    target: { value: "9876543210" },
  });
  fireEvent.change(screen.getByLabelText(/^Pin Code$/i), {
    target: { value: "411004" },
  });
  fireEvent.change(screen.getByLabelText(/^Address$/i), {
    target: { value: "Flat 402, Sahyadri CHS, Pune" },
  });
  fireEvent.click(screen.getByRole("button", { name: /Confirm General PickUp/i }));

  expect(screen.getByText(/PickUp Request Logged/i)).toBeInTheDocument();
});

test("navigates across all primary routes, footer streams, and redirects legacy/unknown routes", async () => {
  renderApp("/");

  fireEvent.click(screen.getAllByRole("link", { name: /^Where Waste Goes$/i })[0]);
  expect(
    await screen.findByRole("heading", { name: /Where Your Waste Goes/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: /^About pREcure$/i })[0]);
  expect(
    await screen.findByRole("heading", { name: /About pREcure/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: /^Contact$/i })[0]);
  expect(
    await screen.findByRole("heading", { name: /Partner With pREcure/i })
  ).toBeInTheDocument();

  // Footer stream link navigates to /pickup-your-waste?stream=wet
  fireEvent.click(screen.getByRole("link", { name: /Green Bin — Wet & Organic Waste/i }));
  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/pickup-your-waste");
  expect(window.location.search).toBe("?stream=wet");
});

test("redirects legacy /waste-guide to /pickup-your-waste", async () => {
  renderApp("/waste-guide");
  expect(
    await screen.findByRole("heading", {
      name: /PickUp Your Waste With QR-Tracked Precision/i,
    })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/pickup-your-waste");
});

test("redirects unknown client routes to home", async () => {
  renderApp("/missing-route");
  expect(
    await screen.findByRole("heading", { name: /Know Where Your Waste Goes/i })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/");
});
