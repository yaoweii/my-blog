// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://your-username.github.io/my-blog',
  base: '/my-blog',
  build: {
    format: 'directory',
  },
});
