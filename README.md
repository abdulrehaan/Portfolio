# Mohammed Abdul Rehaan · AI Engineer Portfolio

A futuristic, neural-network-themed personal portfolio built with **React, TypeScript, Vite, Tailwind CSS v4, Motion and Three.js**.

## Features

- Interactive 3D neural-network hero (React Three Fiber) that reacts to the mouse
- "Decoding" tagline animation, scroll-progress bar and hero parallax
- Scroll-triggered reveals, an experience timeline that fills as you scroll, and count-up stats
- Hover effects: 3D tilt + cursor spotlight on project cards, magnetic buttons, glitch nav links, glowing skill chips, custom neon cursor
- Responsive layout with a mobile menu
- Respects `prefers-reduced-motion` (turns off the 3D scene and heavy motion)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build locally
```

## Editing content

All text (profile, skills, experience, projects, certifications, links) lives in
[`src/data/portfolio.ts`](src/data/portfolio.ts). The downloadable resume is `public/resume.pdf`.

## Deploying

`vite.config.ts` uses `base: "./"`, so the contents of `dist/` can be served from any static host
(GitHub Pages, Vercel, Netlify) without changes.
