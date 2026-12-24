# Mohammed Abdul Rehaan · AI Engineer Portfolio

My personal portfolio site. I'm an AI engineer working in computer vision, generative AI and data analytics.
The site has a futuristic, neural-network theme and is built with React and TypeScript.

**Live site: [abdulrehaan.vercel.app](https://abdulrehaan.vercel.app/)**

[LinkedIn](https://www.linkedin.com/in/mohammed-abdul-rehaan) · [GitHub](https://github.com/abdulrehaan) · [Resume](public/resume.pdf)

## What's on the site

The home page opens with the hero and an "At a glance" overview: short tiles for About, Experience, Projects,
Skills and Certifications, each linking to its own page, plus a contact strip. Every section below has its own
page (`/about`, `/skills`, `/experience`, `/projects`, `/certifications`, `/contact`) with links to the
previous and next page at the bottom.

| Page | Content |
| --- | --- |
| Home: hero | Black-and-white portrait that fades smoothly into the page, "Hi, I'm Rehaan.", links to projects, resume, LinkedIn and GitHub |
| About | A bio that lights up word by word like an attention model, education, stat cards with animated mini-charts, then "My journey" (a timeline from 2022 to now), "What I bring" (three areas, each linked to the proof) and "How I work" (four principles) |
| Skills | An interactive neural web that bursts open into skill groups and skills as it scrolls into view (click the core to collapse or reopen); phones also get a plain skill list |
| Experience | Career drawn as a training-loss curve; each internship is a checkpoint. Cards are listed newest first, the checkpoint of the card you're reading lights up, and each card has an animated background showing that kind of work |
| Projects | GenCopy first as a full-width featured card with a preview of the app and a "Try it live" button, then RoadGuard AI with a looping demo clip of a real run of the app; each card follows Problem → Built → Impact and links down to its full model or system card (model details, data, evaluation, limitations), shown in depth further down the page |
| Certifications | Courses and certificates that spiral out from the centre over a slowly turning spiral |
| Contact | Email (with a copy button), LinkedIn and GitHub |

## Tech stack

- **Framework:** React 19 + TypeScript, built with Vite
- **Styling:** Tailwind CSS v4; Instrument Serif for the big headings, Space Grotesk and JetBrains Mono for text and labels
- **Routing:** React Router (one page per section)
- **Animation:** Motion (scroll reveals, parallax, hover effects)
- **Icons:** Lucide

## Features

- Black-and-white portrait hero that fades smoothly into the page
- Scroll-progress bar and hero parallax
- Scroll-triggered reveals, count-up stats and a timeline that fills as you scroll
- Skill web drawn on a canvas, with data pulses, hover highlighting and a phone layout
- Full model and system cards on the Projects page, with score bars for evaluation metrics
- Cards with thin gradient borders, a gentle 3D tilt and cursor spotlight on projects, magnetic buttons and a soft fade between pages
- Responsive layout with a mobile menu
- Honours `prefers-reduced-motion`: heavy animations are turned off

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
  og-image.jpg          # the preview image shown when the link is shared
  media/                # project preview image, RoadGuard demo clip and its still
src/
  data/portfolio.ts     # all site content: profile, skills, experience, projects, links
  components/           # one component per section, plus shared UI (Reveal, MagneticButton, ...)
  pages/                # the home page, the shared page wrapper and the 404 page
  App.tsx               # site layout and the page routes
  index.css             # theme colours and global styles
```

## Updating content

All the text lives in [`src/data/portfolio.ts`](src/data/portfolio.ts). Edit that file to change the profile,
skills, experience, projects, certifications or links. You don't need to touch any components.
To update the resume, replace `public/resume.pdf`.

In the model cards, an item marked `todo: true` is a placeholder: it shows in amber when you run `npm run dev`
and is left out of the live site. Fill in the real value and delete `todo: true` to publish it.

## Deploying

The site is hosted on Vercel at [abdulrehaan.vercel.app](https://abdulrehaan.vercel.app/). Every push to `main`
deploys automatically.

Each page has its own address, so the host must send every path to `index.html`: `vercel.json` does this on
Vercel. On another static host, add the equivalent rewrite (for example a `_redirects` file on Netlify). If the site moves to a new address, update the `og:url`,
`og:image`, `twitter:image` and `canonical` links in `index.html`.
