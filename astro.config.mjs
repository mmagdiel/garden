// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { codeTheme } from './src/lib/code-theme.mjs';

export default defineConfig({
  site: 'https://mmagdiel.dev',
  trailingSlash: 'always',
  i18n: { defaultLocale: 'es', locales: ['es', 'en'], routing: { prefixDefaultLocale: false } },
  // Projects live on the home page; there is no separate index.
  redirects: { '/proyectos': '/', '/en/projects': '/en/' },
  integrations: [mdx(), sitemap({ filter: page => !/\/(styleguide|guia-de-estilos|404)\//.test(page) })],
  markdown: { shikiConfig: { theme: codeTheme } },
  vite: { plugins: [tailwindcss()] },
});
