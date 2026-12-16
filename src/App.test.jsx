import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { expect, test } from "vitest";
import App from "./App.jsx";
import { categories, gallery, products } from "./catalog.js";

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
  expect(screen.getByRole("heading", { name: "Uh Oh! Page not found!" })).toBeInTheDocument();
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

test("preserves the original About page sections and company figures", () => {
  renderPage("/about");

  for (const name of ["Technology", "Our Mission", "Our Vision", "Our Values"]) {
    expect(screen.getByRole("heading", { name })).toBeInTheDocument();
  }

  for (const figure of ["50+", "200+", "350+", "43+"]) {
    expect(screen.getByText(figure)).toBeInTheDocument();
  }
});

test.each(categories)("lists every original product under $name", (category) => {
  renderPage(category.path);
  const main = screen.getByRole("main");
  expect(within(main).getByRole("heading", { level: 1, name: category.name })).toBeInTheDocument();

  for (const product of category.products) {
    expect(within(main).getByRole("heading", { level: 2, name: product.fullname || product.name })).toBeInTheDocument();
  }
});

test.each(products)("renders the original product detail route for $name", (product) => {
  renderPage(product.path);
  expect(screen.getByRole("heading", { level: 1, name: product.fullname || product.name })).toBeInTheDocument();

  if (product.applications?.length) expect(screen.getByRole("heading", { name: "Applications" })).toBeInTheDocument();
  if (product.advantages?.length) expect(screen.getByRole("heading", { name: "Benefits" })).toBeInTheDocument();

  const detailSections = {
    ...product.additional,
    ...product.additionalDesc,
    ...product.sheetinfo,
  };

  for (const title of Object.keys(detailSections)) {
    expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
  }
});

test("keeps every original photo available from the gallery", () => {
  renderPage("/photos");
  const main = screen.getByRole("main");
  expect(within(main).getAllByRole("img")).toHaveLength(gallery.length);
  for (const { image, name } of gallery) {
    expect(within(main).getByRole("link", { name: `View photo of ${name}` })).toHaveAttribute("href", image.url);
  }
});
