import type { APIRoute } from 'astro';
import { site, langs } from '../data/site';
import { pageKeys, href } from '../i18n';

export const GET: APIRoute = () => {
  const urls = pageKeys.filter((page) => page !== 'scope' && page !== 'team')
    .flatMap((page) =>
      langs.map((lang) => {
        const alternates = langs
          .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${href(l, page)}"/>`)
          .join('\n');
        return `  <url>\n    <loc>${site.url}${href(lang, page)}</loc>\n${alternates}\n  </url>`;
      }),
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
