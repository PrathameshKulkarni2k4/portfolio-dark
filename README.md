# portfolio-dark

A portfolio built like the Netflix *Dark* guide: a portrait field of five characters,
and a full-screen slide record for each one. Content is pulled from
`Prathamesh_Kulkarni_portfolio`.

## Structure

- **Gate** — loading mask, then a chapter picker (About · Work · Experience · Stack · Contact)
- **Field** (`#/`) — five portraits in a dark starfield, dashed lines linking them
- **Record** (`#/about`, `#/work`, `#/experience`, `#/stack`, `#/contact`) — full-screen
  slides, scroll-snapped, each with an eyebrow, a title, a paragraph and a year on the right rail
- Search (Who / What) over every slide; menu lists the chapters

## Stack

- Vanilla JS + CSS, Vite build. No 3D runtime: the art is inline SVG, the embers a 2D canvas.
- Fonts: Inter + JetBrains Mono.

## Run

```bash
npm install
npm run dev      # local dev
npm run build    # static site in dist/
```

## Controls

Scroll (or ↓ / ↑) for the next slide, Esc to return to the field, menu for the chapter list,
the magnifier for search.

## Deploy

Static site — `dist/` deploys to Vercel, GitHub Pages or any static host.
