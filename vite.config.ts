import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const ARTIFACT = !!process.env.ARTIFACT;

/**
 * Adobe Fonts kit (Ambroise Std François + Ambroise Std Italic), kit id pdc8xhx,
 * allowed on *.vercel.app and localhost. Add your production domain to the kit
 * at fonts.adobe.com before launch. The sandboxed artifact preview cannot load
 * Typekit, so that build omits it and uses the self-hosted condensed fallback.
 */
function adobeFonts(): Plugin {
  return {
    name: 'adobe-fonts-kit',
    transformIndexHtml(html) {
      if (ARTIFACT) return html.replace('<!-- adobe-fonts -->', '');
      return html
        // the condensed fallback is only needed where Typekit cannot load
        .replace(/\s*<link rel="preload" href="\/fonts\/noto-serif-display-latin\.woff2"[^>]*>/, '')
        .replace(
        '<!-- adobe-fonts -->',
        '<link rel="preconnect" href="https://use.typekit.net" crossorigin />\n    <link rel="stylesheet" href="https://use.typekit.net/pdc8xhx.css" />',
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), adobeFonts()],
  // ARTIFACT=1 builds with relative paths for hosting inside a sub-path / sandboxed frame.
  base: ARTIFACT ? './' : '/',
  build: { target: 'es2020', sourcemap: false },
});
