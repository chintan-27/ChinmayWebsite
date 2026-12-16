import manifest from "./optimized/manifest.json";

const urls = import.meta.glob("./optimized/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

export function imageFor(path) {
  const entry = manifest[path];
  if (!entry) return undefined;

  return {
    ...entry,
    url: urls[`./optimized/${entry.file}`],
    smallUrl: entry.small ? urls[`./optimized/${entry.small}`] : undefined,
  };
}

export const heroSizes = "(max-width: 750px) 100vw, 70vw";
