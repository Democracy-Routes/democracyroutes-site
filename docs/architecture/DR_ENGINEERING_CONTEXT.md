# Democracy Routes website

The Astro site in `web/` generates HTML for five languages. The homepage pairs an illustrative assembly with the four existing route scenes. The Citizens, Polis and movements pages keep their step-by-step animations. Team and Scope URLs redirect to sections of the corresponding language’s About page. Canonical pages are listed in the sitemap.

The site branch can be built and reviewed independently of the running website. Publish only the standalone Astro source and its public assets to GitHub, using a clean history. The outer repository contains the older CMS and local operational files.

## November 2026 restructure

Commit `822a043` on `site/assembly-route` went live on democracyroutes.com on 25 November 2026. All five public homepages, ten compatibility redirects and destinations, the sitemap and the animation script were verified after deployment. The previous production image is tagged locally as `democracyroutes-web:before-assembly-route`. Contact and controller details are maintained in `web/src/data/site.ts`.
