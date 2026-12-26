import { defineConfig } from 'vocs/config';

// FluxGantt docs + landing site. `rootDir: '.'` makes Vocs read pages from `./pages` at the repo
// root (its default rootDir is `docs`). `srcDir: '.'` matches: Vocs 2.x defaults to
// `<rootDir>/src/pages`, but pages here live directly under `<rootDir>/pages` (no `src/`
// nesting). Visual identity mirrors the design tokens in the FluxGantt spec §8.2
// (https://github.com/thai-pc/fluxgantt/blob/master/docs/fluxgantt-spec.md): indigo #6366f1 as
// the accent (lightened to #818cf8 for dark-mode contrast).
export default defineConfig({
  rootDir: '.',
  srcDir: '.',
  // Deployment target is Cloudflare Pages at https://fluxgantt.thai-pc.com, served from the
  // domain root (no `basePath`; Vocs' default is `/`). `renderStrategy: 'full-static'` is what
  // makes the build emit real HTML (the default, 'dynamic', emits none — it expects a Node
  // server).
  renderStrategy: 'full-static',
  // Canonicals, `og:url` and the sitemap are composed from this origin.
  baseUrl: 'https://fluxgantt.thai-pc.com',
  // Vocs' sitemap is `baseUrl + pagePath` (vocs/internal/vite-plugins.ts). That ignores
  // `basePath`, which is why it stayed off while the site was meant for a GitHub Pages sub-path;
  // at the domain root the two agree, so it is left at its default (on; it also emits
  // robots.txt).
  title: 'FluxGantt',
  description: 'MIT-licensed TypeScript Gantt chart library: critical path, headless engine, React, Vue, Svelte and Angular.',
  ogImageUrl: 'https://fluxgantt.thai-pc.com/og.png',
  titleTemplate: '%s · FluxGantt',
  // The mark matches the one in public/og.png. favicon.ico covers clients that ignore SVG icons.
  iconUrl: '/favicon.svg',
  logoUrl: { light: '/logo-light.svg', dark: '/logo-dark.svg' },
  accentColor: 'light-dark(#6366f1, #818cf8)',
  // Vocs 2.x dropped the `font.google` shorthand; load the Google Font via a head <link> instead.
  head: {
    // No `<base href>`. Vocs defaults it to `baseUrl`, which resolves every root-relative asset
    // and router import against the production origin: a Cloudflare preview deploy
    // (`*.pages.dev`) or a local serve would then load production's scripts (or 404 on hashes
    // production does not have yet). Every URL Vocs emits is already root-relative, so the tag
    // buys nothing.
    base: false,
    meta: { themeColor: '#6366f1' },
    link: [
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' },
    ],
  },
  topNav: [
    { text: 'Docs', link: '/docs/installation' },
    { text: 'Examples', link: '/docs/examples' },
    { text: 'Comparison', link: '/docs/comparison' },
    { text: 'API', link: '/docs/api' },
    { text: 'GitHub', link: 'https://github.com/thai-pc/fluxgantt' },
    { text: 'YouTube', link: 'https://www.youtube.com/@FluxFamilyHQ' },
  ],
  socials: [
    { icon: 'github', link: 'https://github.com/thai-pc/fluxgantt' },
  ],
  sidebar: [
    {
      text: 'Getting Started',
      items: [
        { text: 'Introduction', link: '/' },
        { text: 'Installation', link: '/docs/installation' },
        { text: 'Quick Start', link: '/docs/quick-start' },
        { text: 'Examples', link: '/docs/examples' },
        { text: 'Comparison', link: '/docs/comparison' },
      ],
    },
    {
      text: 'Core Concepts',
      items: [
        { text: 'Tasks', link: '/docs/concepts/tasks' },
        { text: 'Dependencies', link: '/docs/concepts/dependencies' },
        { text: 'Hierarchy', link: '/docs/concepts/hierarchy' },
        { text: 'Critical Path', link: '/docs/concepts/critical-path' },
        { text: 'Working Calendar', link: '/docs/concepts/working-calendar' },
        { text: 'Grid Columns', link: '/docs/concepts/grid-columns' },
      ],
    },
    {
      text: 'Interactions',
      items: [
        { text: 'Drag & Drop', link: '/docs/interactions/drag' },
        { text: 'Grid Keyboard', link: '/docs/interactions/grid-keyboard' },
        { text: 'Editing Cells', link: '/docs/interactions/editing-cells' },
        { text: 'Read-only Mode', link: '/docs/interactions/read-only' },
      ],
    },
    {
      text: 'Import & Export',
      items: [{ text: 'JSON, CSV, SVG, PNG', link: '/docs/import-export' }],
    },
    {
      text: 'AI',
      items: [{ text: 'MCP Server', link: '/docs/mcp' }],
    },
    {
      text: 'Frameworks',
      items: [
        { text: 'React', link: '/docs/frameworks/react' },
        { text: 'Vue', link: '/docs/frameworks/vue' },
        { text: 'Svelte', link: '/docs/frameworks/svelte' },
        { text: 'Angular', link: '/docs/frameworks/angular' },
      ],
    },
    {
      text: 'Reference',
      items: [
        { text: 'API Surface', link: '/docs/api' },
        { text: 'Stability', link: '/docs/stability' },
        { text: 'Theming', link: '/docs/theming' },
        { text: 'Responsive & Touch', link: '/docs/responsive' },
        { text: 'i18n', link: '/docs/i18n' },
        { text: 'Right-to-left', link: '/docs/rtl' },
      ],
    },
  ],
});
