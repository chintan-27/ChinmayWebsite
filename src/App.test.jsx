import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { expect, test } from "vitest";
import App from "./App.jsx";
import { products } from "./catalog.js";

function renderPage(path) {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
  return userEvent.setup();
}

test("browses the catalogue and searches for products", async () => {
  const user = renderPage("/");
  await user.click(within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", { name: "All Products" }));
  await user.type(screen.getByRole("searchbox", { name: "Search products" }), "finned");
  expect(screen.getByRole("heading", { name: "Finned Tubes" })).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("1 product");
});

test("opens a legacy product URL and pre-fills its enquiry", async () => {
  const user = renderPage("/products/Brass%20Products/Brass%20Pipes%2063!37");
  const product = products.find((item) => item.name === "Brass Pipes 63/37");
  const title = product.fullname || product.name;
  expect(screen.getByRole("heading", { name: title, level: 1 })).toBeInTheDocument();
  await user.click(screen.getByRole("link", { name: "Enquire about this product" }));
  expect(screen.getByRole("textbox", { name: "Subject" })).toHaveValue(`Enquiry about ${title}`);
});

test("handles an unknown product without breaking navigation", () => {
  renderPage("/products/Brass%20Products/unknown");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Browse products" })).toBeInTheDocument();
});

test("all existing catalogue entries resolve to a product image", () => {
  expect(products.length).toBeGreaterThan(0);
  expect(products.filter((product) => !product.image)).toEqual([]);
});

test("keeps a real preview in the reserved hero slot if the full image fails", () => {
  renderPage("/");
  const hero = screen.getByRole("region", { name: "Featured products" });
  const photo = hero.querySelector(".hero-image");
  const img = photo.querySelector("img");
  expect(img).toHaveAttribute("width", "1200");
  expect(img).toHaveAttribute("height", "800");
  expect(img).toHaveAttribute("fetchpriority", "high");
  expect(img).toHaveAttribute("srcset", expect.stringContaining("600w"));
  expect(photo.style.getPropertyValue("--photo-preview")).toContain("data:image/webp;base64,");
  fireEvent.error(img);
  expect(photo.querySelector("img")).toBeNull();
  expect(photo.style.getPropertyValue("--photo-preview")).toContain("data:image/webp;base64,");
});

test("lets visitors change featured products with the carousel controls", async () => {
  const user = renderPage("/");
  await user.click(screen.getByRole("button", { name: "Next featured product" }));
  expect(screen.getByRole("heading", { level: 1, name: /copper pipes up to 12-inch/ })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Play slideshow" })).toBeInTheDocument();
});
