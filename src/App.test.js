import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App.jsx";

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.matchMedia =
    window.matchMedia ||
    function () {
      return {
        matches: false,
        addEventListener: () => {},
        removeEventListener: () => {},
      };
    };
});

test("renders ZeroPrecure hero heading, official logo, and all four bins", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Know Where Your Waste Goes/i })
  ).toBeInTheDocument();
  expect(screen.getByAltText(/ZeroPrecure pREcure official logo/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Wet Waste bin/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Dry Waste bin/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Sanitary Waste bin/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /General Waste bin/i })).toBeInTheDocument();
});

test("supports tap-to-sort, rejects wrong bin, completes all items, and resets", () => {
  render(<App />);

  // Select Banana Peel and tap wrong bin (Dry Waste)
  const bananaCard = screen.getByRole("button", { name: /Banana Peel/i });
  fireEvent.keyDown(bananaCard, { key: "Enter" });
  expect(screen.getByText(/Now select the correct dustbin/i)).toBeInTheDocument();

  const dryBin = screen.getByRole("button", { name: /Dry Waste bin/i });
  fireEvent.click(dryBin);
  expect(screen.getByText(/Not quite! Banana Peel does not go in Dry Waste/i)).toBeInTheDocument();
  expect(screen.getByText(/Sorted: 0 \/ 6/i)).toBeInTheDocument();

  // Sort Banana Peel into Wet Waste
  const wetBin = screen.getByRole("button", { name: /Wet Waste bin/i });
  fireEvent.click(wetBin);
  expect(screen.getByText(/Sorted: 1 \/ 6/i)).toBeInTheDocument();

  // Sort remaining 5 items
  const pairs = [
    [/Plastic Bottle/i, /Dry Waste bin/i],
    [/Sanitary Pad/i, /Sanitary Waste bin/i],
    [/Used Light Bulb/i, /General Waste bin/i],
    [/Newspaper/i, /Dry Waste bin/i],
    [/Tea Bag/i, /Wet Waste bin/i],
  ];

  for (const [itemPattern, binPattern] of pairs) {
    fireEvent.keyDown(screen.getByRole("button", { name: itemPattern }), { key: "Enter" });
    fireEvent.click(screen.getByRole("button", { name: binPattern }));
  }

  expect(screen.getByText(/Great Job! You're Making a Difference\./i)).toBeInTheDocument();
  expect(screen.getByText(/Sorted: 6 \/ 6/i)).toBeInTheDocument();

  // Reset works
  fireEvent.click(screen.getByRole("button", { name: /Reset Sorting/i }));
  expect(screen.getByText(/Sorted: 0 \/ 6/i)).toBeInTheDocument();
});

test("navigates across all primary routes", () => {
  render(<App />);

  fireEvent.click(screen.getAllByRole("link", { name: /^Waste Guide$/i })[0]);
  expect(
    screen.getByRole("heading", { name: /pREcure Waste Segregation Guide/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: /^Where Waste Goes$/i })[0]);
  expect(
    screen.getByRole("heading", { name: /Where Your Waste Goes/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: /^About pREcure$/i })[0]);
  expect(
    screen.getByRole("heading", { name: /About ZeroPrecure/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: /^Contact$/i })[0]);
  expect(
    screen.getByRole("heading", { name: /Partner With ZeroPrecure/i })
  ).toBeInTheDocument();
});
