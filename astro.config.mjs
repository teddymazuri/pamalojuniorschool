// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages';
const repoName = process.env.GITHUB_REPO_NAME || 'pamalojuniorschool';

export default defineConfig({
  site: process.env.SITE_URL || 'https://pamalojuniorschool.pages.dev',
  base: isGitHubPages ? `/${repoName}` : '/',
  trailingSlash: 'ignore',
  integrations: [
    tailwind({
      applyBaseStyles: false, // we control base styles in global.css
    }),
    sitemap(),
  ],
  build: {
    assets: 'assets',
  },
});