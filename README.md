# Democracy Routes website

Source for [democracyroutes.com](https://democracyroutes.com), a static Astro website about Citizens and Polis.

## Local development

Use Node.js 22 LTS. In this directory run `npm ci` and then `npm run dev`. Run `npm run build` to generate the site in `dist/`, or `npm run preview` to view the build locally.

## Editing the site

The English, Italian, French, German and Spanish text lives in `src/i18n/`. The homepage follows a fictional neighbourhood meeting. Product walkthroughs and installation guides are in `src/i18n/landing/`. Each walkthrough step has a corresponding illustration in `src/data/landing.ts`.

`src/components/Scene.astro` and `Flow.astro` draw the illustrations. The site serves its own fonts and scripts. The font licences are in `public/fonts/`.
