# Vibrant Fashions - Home page

React (Vite) implementation of the **Home page** from the Figma file *Fashion industry website*
(`home page`, 1920px canvas). Component-per-section, React Router, CSS Modules.

## Run

```bash
npm install
npm run assets   # downloads the images/icons exported from Figma into src/assets
npm run dev
```

`npm run assets` must run once before the images show. The Figma download links expire
7 days after they were generated (2026-12-15), so run it soon. Files already in
`src/assets` are skipped.

## Structure

```
src/
  App.jsx                 routes (/, /about, /women, /men, /kids, /contact, policy pages, 404)
  components/
    layout/               Layout, Header, Footer
    home/                 Hero, Collections, ShopByCategory, Menswear,
                          KidsCollection, Features, PromoBanner, BrandMarquee
    common/               SectionHeading, Underline, CropImage
  data/                   home.js, site.js (copy, links, image crops)
  pages/                  Home, PlaceholderPage
  styles/global.css       colour + font tokens
  assets/                 img/, icons/ (filled by npm run assets)
```

## Design values

All sizes come straight from Figma at 1920px: section heights and offsets, paddings, gaps,
font sizes and line heights, radii and colours.

| Token | Value |
| --- | --- |
| Maroon | `#800000` |
| Maroon dark | `#520000` |
| Footer / input | `#410000` |
| Headings | Abhaya Libre 700 |
| Body / titles | Libre Baskerville 400 / 700 |
| Buttons / footer links | Jost 500 / 600 |
| Newsletter | Lexend 700 |

Fonts are bundled through `@fontsource`, so no Google Fonts request is needed.

The page is built at 1920px. On narrower screens `Layout` scales the whole page
proportionally, so spacing and type keep their Figma ratios.
