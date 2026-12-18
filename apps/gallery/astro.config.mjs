// Gallery: a static Astro site generated from Component metadata (ADR-0006).
import { defineConfig } from 'astro/config';
import browserslist from 'browserslist';
import { browserslistToTargets } from 'lightningcss';

export default defineConfig({
  output: 'static',
  vite: {
    css: {
      transformer: 'lightningcss',
      lightningcss: {
        // Lower modern CSS to the Baseline "widely available" floor (ADR-0004).
        targets: browserslistToTargets(browserslist('baseline widely available')),
      },
    },
    build: { cssMinify: 'lightningcss' },
  },
});
