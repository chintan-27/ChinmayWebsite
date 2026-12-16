import details from "./details.json";

import { imageFor } from "./images.js";
import imageManifest from "./optimized/manifest.json";

const categoryLabels = {
  "Copper Products": "Copper",
  "Brass Products": "Brass",
  "Cupro Nickel Products": "Cupro Nickel",
  Sheets: "Sheets & Foils",
  "Other Products": "Other Metals",
};

const categoryPhotos = {
  "Copper Products": "Copper Pipes and Tubes",
  "Brass Products": "Brass Pipes 63/37",
  "Cupro Nickel Products": "Cupro Nickel 90/10",
  Sheets: "Copper Foils",
  "Other Products": "Copper Wires",
};

export function categoryPath(category) {
  return `/listproducts/${encodeURIComponent(category)}`;
}

function productPath(category, name) {
  const product = encodeURIComponent(name.replaceAll("/", "!"));
  return `/products/${encodeURIComponent(category)}/${product}`;
}

export const categories = Object.entries(details).map(([name, entries]) => {
  const products = Object.entries(entries).map(([productName, productDetails]) => ({
    ...productDetails,
    name: productName,
    category: name,
    label: categoryLabels[name],
    image: imageFor(`src/images/${productName.replaceAll("/", " ")}.jpg`),
    path: productPath(name, productName),
  }));

  return {
    name,
    label: categoryLabels[name],
    path: categoryPath(name),
    image: products.find((product) => product.name === categoryPhotos[name])?.image,
    products,
  };
});

export const products = categories.flatMap((category) => category.products);

export const gallery = Object.keys(imageManifest)
  .filter((path) => /^src\/images\/[^/]+$/.test(path))
  .map((path) => ({
    name: path.slice("src/images/".length).replace(/\.[^.]+$/, ""),
    image: imageFor(path),
  }));
