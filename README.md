# tattva-3d — t-3d.me

Website of **tattva-3d**, a small 3D printing and part-design service in Aalborg, Denmark.
Personal gifts made to order: photo gifts, 3D maps, lamps and lightboxes, plus custom parts.

Live site: [t-3d.me](https://t-3d.me) · Instagram: [@tattva_3d](https://www.instagram.com/tattva_3d/)

## How it's built
- [Astro 5](https://astro.build/) + [Tailwind CSS](https://tailwindcss.com/), based on the
  [AstroWind](https://github.com/arthelokyo/astrowind) template (MIT licence, see `LICENSE.md`).
- English and Danish (`/da/`).
- All products, prices and add-ons come from one file: `src/data/products.ts`.
- Site settings (name, SEO defaults) live in `astro.config.ts`.
- Hosted on GitHub Pages; every push to `main` deploys via `.github/workflows/astro.yml`.

## Run it locally
```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Product photos
Real photos only, square, metadata stripped, about 300 KB or less each,
in `src/assets/images/Gallery/<product>/`.
