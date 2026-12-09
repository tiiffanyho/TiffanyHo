# Tiffany Ho — Portfolio

My personal site: **[tiffanycho.com](https://tiffanycho.com)**

A painted desk you can click around, plus my projects, experience and the things I love. Built with React, TypeScript and Vite, styled with plain CSS.

## What's on it

| Tab | What it shows |
|---|---|
| **About Me** | A short intro, my photo, a hand-drawn lightbulb line, a few projects and where I've worked |
| **My Desk** | A painted desk scene with clickable objects; switches between dusk and night with light/dark mode |
| **Experience** | Each role as a "chapter", plus community involvement, with a resume download |
| **Projects** | Project cards with short silent clips that play on hover; each opens a full page with screenshots and demo videos |
| **Passions** | Cut-out photos of cooking, baking, reading, travel, painting and more |

The left panel has my name, links, resume button and an "i love…" photo collage. Light and dark mode are both supported, and the layout works on phones.

## Tech stack

- **React 19** + **TypeScript**
- **Vite** for the dev server and build
- **Framer Motion** for tab transitions
- **Plain CSS**: no UI library or Tailwind
- Images are **AVIF** to keep the site light

## Editing content

Most changes only need a data file:

```
src/data/
  projects.ts     ← projects: text, tags, links, images, demo video, hover clip (preview)
  experience.ts   ← jobs
  community.ts    ← community involvement
  passions.ts     ← Passions tab items
  travel.ts, reading.ts, gallery.ts
```

- **First image = cover.** In `projects.ts`, `images[0]` is the card thumbnail.
- **Hover clips.** A short muted `.mp4` in `preview` plays on the card. `video` (YouTube or `.mp4`) plays on the project page.
- **New images.** Convert to AVIF and keep the width and height even numbers (odd sizes can show up blank in some browsers):
  ```bash
  sips -s format avif -s formatOptions 62 input.png --out output.avif
  ```

## Project structure

```
src/
  App.tsx                 ← root layout
  components/
    LeftPanel.tsx         ← name, links, resume button, collage
    LeftCollage.tsx       ← "i love…" photo collage
    StatusBar.tsx         ← availability + social icons
    RightPanel.tsx        ← tab bar and tab switching
    DrawnLine.tsx         ← the hand-drawn lightbulb line
    tabs/                 ← About, Home (My Desk), Experience, Projects, Passions
    images/               ← all site images, logos and clips
  data/                   ← content (see above)
  styles/
    tokens.css            ← colors, fonts, spacing (light + dark)
    components.css        ← shared classes
  index.css               ← component styles
public/
  og.jpg                  ← link-preview image for iMessage, LinkedIn, etc.
```

## Running locally

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the built site
```

## Deploying

The site is hosted on **Cloudflare Workers**, connected to this GitHub repo. Every push to `main` rebuilds and publishes it to [tiffanycho.com](https://tiffanycho.com) in about a minute.
