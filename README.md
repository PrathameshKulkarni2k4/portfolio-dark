# portfolio-dark

A portfolio built like the Netflix *Dark* guide: a portrait field of five characters,
and a full-screen slide record for each one. Content is pulled from
`Prathamesh_Kulkarni_portfolio`; the stills are edited photos from Google Drive
(cropped, graded, grained) and the sound is synthesised with the Web Audio API.

## Structure

- **Gate** — loading mask, then a chapter picker (About · Work · Experience · Stack · Contact)
- **Field** (`#/`) — five portraits in a dark starfield, dashed lines linking them
- **Record** (`#/about`, `#/work`, `#/experience`, `#/stack`, `#/contact`) — full-screen
  slides, scroll-snapped, each with an eyebrow, a title, a paragraph and a year on the right rail
- Search (Who / What) over every slide; menu lists the chapters

## Stack

- Vanilla JS + CSS, Vite build. No 3D runtime: the photos are static JPEGs, the ripple field a 2D canvas,
  the ambient drone and UI clicks are generated in code.
- Fonts: Inter + JetBrains Mono.

## Run

```bash
npm install
npm run dev      # local dev
npm run build    # static site in dist/
```

## Controls

Scroll (or ↓ / ↑) for the next slide, Esc to return to the field, menu for the chapter list,
the magnifier for search, and **Sound off / on** in the bottom-left corner.

## Deploy

Static site — `dist/` deploys to Vercel, GitHub Pages or any static host.
