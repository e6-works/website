import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import site from './src/data/site.json' with { type: 'json' };

export default defineConfig({
  // Netlify sets URL to the site's primary address, so the domain is not repeated here.
  site: process.env.URL ?? 'http://localhost:4321',
  integrations: [
    starlight({
      title: site.name,
      description: site.description,
      logo: { src: './src/assets/e6.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: site.github }],
      pagefind: false,
      customCss: ['@fontsource-variable/outfit', './src/styles/e6.css'],
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
      },
    }),
  ],
});
