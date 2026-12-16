# Siddhivinayak Group website

A React and Vite site for Siddhivinayak Group of Companies. It includes a searchable product catalogue, technical product pages, a photo gallery, a downloadable brochure and an enquiry form.

## Local development

Use Node.js 22.13 or newer in the 22.x line, or Node.js 24 and later.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` and `npm test` to check changes.

## Enquiry form

Copy `.env.example` to `.env.local` and set the EmailJS service ID, template ID and **public** key. The form passes `from_name`, `from_email`, `subject`, `message` and the legacy `contact_number` field. With no configuration, the form opens a prefilled draft in the visitor's email app.

Vite includes `VITE_` variables in the frontend bundle. Put only browser-safe values in those variables and keep private keys out of the project.

## Build and deploy

Run `npm run build` and deploy the contents of `dist/` to your static host. Use `npm run preview` to review the build locally. The app keeps hash-based routing so existing product links and deployments under a subdirectory work without server rewrites.

## Product photography

Keep original photos in their existing source directories. After adding or replacing a photo, run `npm run images:optimize` from the project root with ImageMagick available as `magick`. Commit the generated WebP files and manifest in `src/optimized/`. The build uses these display copies and their embedded previews. A photo added to the product catalogue should use the exact product name as its filename, with slashes replaced by spaces.
