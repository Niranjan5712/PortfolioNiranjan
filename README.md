# Niranjan Sivakumar · portfolio

The source for my portfolio site: **https://niranjan5712.github.io/PortfolioNiranjan/**

I'm an AI Technical Product Analyst in Chennai. The site covers the 8 AI products I've helped take from idea to delivery for enterprise clients, the Indian Army and the Indian Navy, and how I decide what's worth building.

## Built with

React 19, TypeScript, Vite, Tailwind CSS, GSAP and Jest. Every push to `main` runs the tests, builds the site and publishes it to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev     # local preview
npm test        # unit tests
npm run build   # production build in dist/
```

## Editing the content

All text lives in `src/data/profile.ts`. Lines marked `TODO(real result)` are where measured outcomes go once they're available. To show a Resume button, add `public/resume.pdf` and set `contact.resumeUrl` to `'resume.pdf'`.
