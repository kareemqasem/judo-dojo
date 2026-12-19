import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';

// Content Security Policy for the built app: it may only load its own files, so nothing
// (a crafted backup, a bad link) can make it fetch from or send data to another site.
// Added only to the production build: the dev server injects scripts that a strict policy would block.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');
const csp = { name: 'csp', apply: 'build' as const, transformIndexHtml: (html: string) => html.replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n  <meta http-equiv="Content-Security-Policy" content="${CSP}" />`) };

export default defineConfig({
  base: './',
  plugins: [
    preact(),
    csp,
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'Judo Dojo',
        short_name: 'Judo Dojo',
        description: 'Learn judo techniques, terms, history and culture — and track your training.',
        theme_color: '#3b2516',
        background_color: '#f3ead8',
        display: 'standalone',
        start_url: './',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
  test: { environment: 'jsdom', globals: true, include: ['src/**/*.test.ts'] },
});
