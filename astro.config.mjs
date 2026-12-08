import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站點網址：canonical、og:url、RSS、sitemap、robots 都以這裡為準，
// 換網域時只改這一行。
export default defineConfig({
  site: 'https://ziyukk.com',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
