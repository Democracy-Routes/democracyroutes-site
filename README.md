# Democracy Routes website

Source for [democracyroutes.com](https://democracyroutes.com), a static Astro website about Citizens and Polis.

## Local development

Use Node.js 22 LTS. In this directory run `npm ci` and then `npm run dev`. Run `npm run build` to generate the site in `dist/`, or `npm run preview` to view the build locally.

## Editing the site

The English, Italian, French, German and Spanish text lives in `src/i18n/`. The homepage follows a fictional neighbourhood meeting. Product walkthroughs and installation guides are in `src/i18n/landing/`. Each walkthrough step has a corresponding illustration in `src/data/landing.ts`.

`src/components/Scene.astro` and `Flow.astro` draw the illustrations. The site serves its own fonts and scripts. The font licences are in `public/fonts/`.

## Installation page and release artifacts

The localized Install page lives in `src/components/Install.astro`, with text in
`src/i18n/install/` and commands in `src/data/install.ts`. Public deployment
files are under `public/install/`; the build does not require a sibling checkout.
Synchronize those files from a verified `Democracy-Routes/self-hosted` release,
then verify exact clipboard contents, all five localized Install routes, mobile
layout and the production links.

`public_distribution_ready` remains false. Public Alpha availability is a separate
experimental state, not a production-readiness claim.

## Reproducible image build and rollback

Build the static site and unprivileged Nginx image with Node 22:

```sh
docker build -t democracyroutes-web:candidate .
```

Run it with `docker compose up -d`. The container has no application accounts,
sessions, server-side Node runtime or contact form. Preserve the previous image
before deployment and record its immutable ID. To roll back, retag the preserved
image as `web_web:latest` and run the previous Compose project again; do not
rebuild the old source during an incident.

