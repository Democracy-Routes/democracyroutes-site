import { defineConfig } from 'astro/config';

// Fully static output. Stylesheets are never inlined and there are no inline
// scripts, so the strict Content-Security-Policy in nginx.conf holds.
export default defineConfig({
  site: 'https://democracyroutes.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
