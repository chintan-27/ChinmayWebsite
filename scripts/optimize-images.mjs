import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const output = "src/optimized";
const directories = [
  "src/images",
  "src/images/logo",
  "src/aboutpage",
  "src/section4/about-img",
  "src/section5/images",
];
const firstHero = "src/images/brass pipes.jpg";
const manifest = {};
const outputNames = new Set();

mkdirSync(output, { recursive: true });

for (const directory of directories) {
  for (const filename of readdirSync(directory).sort()) {
    if (!/\.jpe?g$/i.test(filename)) continue;

    const source = join(directory, filename);
    const name = basename(filename, extname(filename)).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
    const file = `${name}.webp`;
    if (outputNames.has(file)) throw new Error(`Duplicate output image name: ${file}`);
    outputNames.add(file);

    const max = directory === "src/images/logo" ? 440 : 1200;
    const conversion = [source, "-auto-orient", "-colorspace", "sRGB", "-strip"];
    execFileSync("magick", [...conversion, "-resize", `${max}x${max}>`, "-quality", "80", join(output, file)]);
    const [width, height] = execFileSync("magick", ["identify", "-format", "%w %h", join(output, file)], {
      encoding: "utf8",
    }).split(" ").map(Number);
    const preview = execFileSync("magick", [...conversion, "-resize", "24x24>", "-quality", "55", "webp:-"]);
    manifest[source] = { file, width, height, preview: preview.toString("base64") };

    if (source === firstHero) {
      const small = `${name}-600.webp`;
      execFileSync("magick", [...conversion, "-resize", "600x>", "-quality", "78", join(output, small)]);
      manifest[source].small = small;
    }
  }
}

writeFileSync(join(output, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
