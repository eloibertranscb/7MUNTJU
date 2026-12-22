import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://eloibertranscb.github.io',
  base: '/7MUNTJU/',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
