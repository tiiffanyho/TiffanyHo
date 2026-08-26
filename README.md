# Tiffany Ho — Personal Portfolio

Personal portfolio website built with React, TypeScript, and Vite.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — dev server and build tool
- **Framer Motion** — tab slide animations and sliding indicator
- **Plain CSS** — no UI libraries or Tailwind

## Project Structure

```
src/
  data/
    projects.ts       ← add/edit projects here
    experience.ts     ← add/edit experience here
  components/
    LeftPanel.tsx     ← name, about me, tagline
    StatusBar.tsx     ← availability dot + social icons
    RightPanel.tsx    ← tab bar + animated tab switching
    tabs/
      Home.tsx        ← About me content
      Experience.tsx  ← reads from data/experience.ts
      Projects.tsx    ← reads from data/projects.ts
      Gallery.tsx     ← gallery grid
  styles/
    tokens.css        ← all colors, fonts, spacing (edit here first)
    components.css    ← reusable classes (.card, .tag, .section-head etc.)
  App.tsx             ← root layout
  index.css           ← global reset + component styles
```

## Getting Started

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

Output goes to the `dist/` folder, ready to deploy to any static host (Vercel, Netlify, GitHub Pages, etc.).
