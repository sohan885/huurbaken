# Huurbaken — bilingual concept website (NL / EN)

Portfolio demo for **Huurbaken**, a *fictional* company that buys rented homes, apartments and residential buildings directly from owners in Germany. All imagery is synthetic concept imagery, and the enquiry form is a local-only demo.

Stack: React 18, TypeScript, Vite 5, GSAP + ScrollTrigger (scroll scenes) and Lenis (smoothing). Fonts and images are self-hosted, with no remote assets.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to /dist
npm run preview    # serve /dist at http://localhost:4173
```

Node 18+ is required (tested on Node 22).

## Deploy on Vercel

Import the folder and Vercel detects Vite. `vercel.json` sets the build command, the `dist` output, a SPA rewrite (so `/nl` and `/en` load and refresh correctly) and cache headers for fonts and images.

## Structure

```
public/
  brand/        supplied logo SVG (forest), ivory variant, symbol, brand board
  fonts/        Bodoni Moda + Manrope variable WOFF2 + OFL licences
  images/       the 8 scenes (small/medium/full WebP) + 3 derivative crops + manifest
  favicon.svg   supplied; favicon.ico / favicon-32.png / apple-touch-icon.png generated from it
src/
  i18n/nl.ts    central Dutch dictionary (source shape)
  i18n/en.ts    English dictionary, typed as `Dict`: a missing key is a build error
  i18n/LanguageContext.tsx   lang state, <html lang>, title, description, /nl|/en URL
  state/InquiryContext.tsx   form state (memory only) + validation
  sections/     the 12 chapters (Hero … Footer)
  components/   Header + menu dialog, legal panels, rail, mobile CTA, preloader, Img, Brand
  styles/       fonts.css, base.css, sections.css
```

## Display font: Ambroise Std François (Adobe Fonts)

The headings use **Ambroise Std François** (Typofonderie), the face ERA uses, via an Adobe Fonts web kit created in your Adobe account:

- kit id `pdc8xhx`; it is injected into `index.html` by the `adobe-fonts-kit` plugin in `vite.config.ts`
- allowed domains: `*.vercel.app` and `localhost`. **Add your production domain to the kit at fonts.adobe.com before launch**, or the font won't load there
- CSS: `font-family: 'ambroise-francois-std'` with `font-feature-settings: 'case'`; the italic accent uses `'ambroise-std'` italic
- fallback: a self-hosted static instance of Roboto Serif (OFL; width 50, optical size 144). It is used where Typekit can't load, e.g. the sandboxed artifact preview, which blocks `use.typekit.net`. `npm run build:artifact` omits the kit.

## Stock images (Adobe Stock, free collection, licensed)

| File | Adobe Stock ID | Use |
|---|---|---|
| `stock-foliage-bush.webp` | 385464865 | purple flowering bush, background removed |
| `stock-foliage-ivy.webp` | 745486174 | hanging ivy, background removed |
| `stock-foliage-lilac.webp` | 223876525 | lilac branch, background removed |
| `stock-foliage-hydrangea.webp` | 238573802 | hydrangea, background removed |
| `stock-keys.webp` | 629063422 | house keys (chapter 08 collage) |

The plants move in a light breeze through a small WebGL shader (`WindImage`), with a CSS sway fallback. The clouds between the route and the aerial are procedural WebGL (`Clouds`, fractal noise) and use no image.

## Bilingual behaviour

- Dutch is the default. `/en` and `/nl` load directly, and `/` uses the stored preference, falling back to Dutch.
- The NL/EN switch uses `history.replaceState`, so scroll position, the open menu, form values, the form step, errors and the success state are all kept. Error messages are stored as keys and re-render in the new language immediately.
- The only thing persisted is `localStorage["huurbaken-lang"]`. Form data is never stored, logged or sent.

## Chapter → reference mapping

| # | Chapter | Technique |
|---|---|---|
| 01 | Hero | Full-bleed day courtyard, line-mask headline, matched day/dusk crossfade toggle, scroll cue |
| 02–03 | Small frame → full bleed | Sticky sage stage. `clip-path` inset is measured from the frame slot and scrubbed to 0, with image scale 1.18 → 1.02 and a statement fade-in |
| 03b | Aerial | Panoramic band (`inset 34% 7%`) opening to full screen with a slow whole-image push |
| 04 | Your situation | Stacked Bodoni type; tall door detail and interior crop on separate parallax planes |
| 05 | Clear path | Original SVG route ending in the beacon H; stroke draws on scroll; steps activate (text always visible); vertical route on mobile |
| 06 | Property types | Three image-led bands, titles overlapping the image edge, actions that preselect the type in the form and move focus to it |
| 07 | Different light | Sticky day → dusk crossfade (same fit and object-position) |
| 08 | Curved reveal | A 250vmax ivory disc rises and rotates over the dusk scene, with a curved line of type; then the conversation chapter |
| 09 | Reassurance | Courtyard life, brass door detail and interior crop on three planes; three principles |
| 10 | FAQ | Accordion: `aria-expanded`, `aria-controls`, arrow/Home/End keys, `grid-template-rows` height animation |
| 11 | Inquiry | Two steps, error summary, test-data fill, simulated local success |
| 12 | Footer | Dusk invitation, full-width supplied wordmark, nav, concept disclosure, demo Privacy/Legal panels (`#privacy`, `#juridisch`) |

## Section order (follows the reference)

Hero → disc → frame expands (02) → **horizontal passage** (concept → "Uw woning / Uw volgende / Stap" → the route) → **WebGL clouds part over the aerial** → types on a tilted plane → dusk → disc → conversation → principles → FAQ → inquiry → footer. Below 900px, or with reduced motion, the horizontal passage stacks vertically.

## Reference effects not reproduced

- **Foliage videos**: ERA uses video. Here, licensed stock cut-outs move through a WebGL wind shader instead.
- **Video / 3D camera moves** (the reference's aerial flythrough and cloud pass). These are static images, so the "camera" is only image translate and scale.
- **Feature-morph between day and dusk.** A soft opacity crossfade is used, as the brief requests.
- **Custom circular cursor** ("View available apartments"). It was left out on purpose: it is not needed for an acquisition service and adds pointer-only UI.

## Accessibility and motion

- One `h1`, landmarks, a skip link and visible focus rings.
- The menu and legal panels are native modal `<dialog>`s, so they trap focus, close with Esc and return focus.
- The language buttons use `aria-pressed`. The day/dusk control and the menu work by keyboard.
- `prefers-reduced-motion: reduce` disables Lenis and all scrubs, turns the sticky stages into normal flow, and shows every statement and the dusk image statically.

## Kit notes

The supplied asset ZIP did not contain the font files, licences, PNG originals or favicon fallbacks:
- Bodoni Moda and Manrope (both SIL OFL 1.1) were taken from the npm `@fontsource-variable` packages and self-hosted. Licences are in `public/fonts/`.
- The favicon PNG and ICO files were generated from the supplied `favicon.svg`.
- Only the WebP variants are included, so there are no PNG originals.

## Before a real launch

Replace the Privacy and Legal panel texts and the FAQ wording with legally reviewed content. Add the real company details and connect the form to a real, consented backend. Remove `noindex` from `index.html`.
