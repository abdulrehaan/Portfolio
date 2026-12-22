# Mohammed Abdul Rehaan · AI Engineer Portfolio

My personal portfolio site. I'm an AI engineer working in computer vision, generative AI and data analytics.
The site has a futuristic, neural-network theme and is built with React, TypeScript and Three.js.

[LinkedIn](https://www.linkedin.com/in/mohammed-abdul-rehaan) · [GitHub](https://github.com/abdulrehaan) · [Resume](public/resume.pdf)

## What's on the site

| Section | Content |
| --- | --- |
| Hero | Interactive 3D neural network, animated taglines, links to resume, LinkedIn and GitHub |
| About | Background, education and key stats |
| Skills | Languages, ML / deep learning, generative AI, data tools |
| Experience | A timeline of internships that fills in as you scroll |
| Projects | AI and computer-vision projects with results and tech used |
| Certifications | Courses and certificates |
| Contact | Email, LinkedIn and GitHub |

## Tech stack

- **Framework:** React 19 + TypeScript, built with Vite
- **Styling:** Tailwind CSS v4
- **Animation:** Motion (scroll reveals, parallax, hover effects)
- **3D:** Three.js via React Three Fiber
- **Icons:** Lucide

## Features

- 3D neural-network hero that reacts to the mouse
- "Decoding" tagline animation, scroll-progress bar and hero parallax
- Scroll-triggered reveals, count-up stats and a timeline that fills as you scroll
- Project cards with 3D tilt and a cursor spotlight, magnetic buttons, glitch nav links and a custom neon cursor
- Responsive layout with a mobile menu
- Honours `prefers-reduced-motion`: the 3D scene and heavy animations are turned off

## Running it locally

You need [Node.js](https://nodejs.org/) 20.19+ or 22.12+.

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build into dist/
npm run preview   # serve the production build locally
```

## Project structure

```
public/
  favicon.svg
  resume.pdf            # the resume linked from the site
src/
  data/portfolio.ts     # all site content: profile, skills, experience, projects, links
  components/           # one component per section, plus shared UI (Reveal, MagneticButton, ...)
  App.tsx               # page layout
  index.css             # theme colours and global styles
```

## Updating content

All the text lives in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file to change the profile,
skills, experience, projects, certifications or links. You don't need to touch any components.
To update the resume, replace `public/resume.pdf`.

## Deploying

`vite.config.ts` sets `base: "./"`, so you can upload the built `dist/` folder to any static host
(GitHub Pages, Vercel, Netlify) without changing anything.
