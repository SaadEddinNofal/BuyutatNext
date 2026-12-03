# BuyutatNext — بيوتات

Bilingual real-estate platform presentation built with Next.js. The default is a fast, mobile-friendly landing page with keyword search, platform features, real website previews, FAQ and contact information. A virtual home is available as an explicit opt-in.

The existing WordPress / Houzez website at https://buyutat.com/ continues to handle property listings, search and advertiser contact. This application uses ordinary links only. It does not connect to or modify the WordPress database, PHP, theme, hosting or DNS.

## Local development

Node.js 20.9+ (developed with Node 24).

```powershell
npm ci
npm run dev
```

- Arabic: http://localhost:3000/ar/
- English: http://localhost:3000/en/
- `/` redirects to Arabic. Both locales also provide `/privacy/`.

To review an optimized build:

```powershell
npm run build
npm run start
# If port 3000 is already occupied:
npm run start -- --port 3002
```

The local scripts bind to 127.0.0.1. Stop them with Ctrl+C.

## GitHub and Vercel

The repository contains source, reusable brand assets, tests and a lockfile. Local backups, reports, caches, build output, node_modules and environment secrets are ignored. `.vercelignore` also excludes local-only artifacts from CLI uploads.

Live: https://buyutat-next.vercel.app/ · Source: https://github.com/SaadEddinNofal/BuyutatNext

Vercel project `buyutat-next`, scope `logic-e852`, Next.js framework, Node 24. Releases are uploaded directly with the official Vercel CLI; GitHub automatic deployments are not configured. After linking the project and authenticating, publish from this directory with `vercel deploy --prod --yes --archive=tgz --scope logic-e852`. No database or application API secrets are required. The CLI's local authentication state and `.env.local` must remain ignored.

Origin selection in `src/config/site.ts`:

1. `SITE_URL` when explicitly configured.
2. The actual Vercel deployment origin: preview URL in preview builds; assigned production domain in production builds.
3. `http://localhost:3000` locally.

This origin controls canonicals, hreflang, sitemap, Open Graph and JSON-LD. Do not copy a localhost SITE_URL into Vercel. Optional real verification tokens can be provided as `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`.

A future custom subdomain can be configured separately. Once its DNS/TLS and Vercel project domain are ready, set SITE_URL to the approved HTTPS origin and rebuild. This trial deployment does not modify buyutat.com.

References: [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables), [Vercel deployment workflow](https://vercel.com/docs/projects/deploy-from-cli).

## Experience and architecture

- Next.js App Router, TypeScript, React Server Components, Tailwind CSS and next-themes. The default landing controller does not import an animation library.
- Three.js / React Three Fiber / Drei power a continuous interior with opening doors, furniture, architectural lighting and eight connected rooms.
- Entrance, living room, gallery, winter garden, study, screening room, library and terrace.
- Native scroll drives the camera; a room guide and previous/next controls provide direct access. Current-room hashes survive language changes.
- Every visit starts with the server-rendered platform view, without Canvas or the 3D runtime. WebGL and textures load only when the visitor explicitly selects the virtual tour. Nearby rooms are culled and rendering stops when camera damping settles.
- View changes measure and align the new layout before mounting WebGL, so the camera starts in the selected room without travelling from the old scroll position. Leaving the tour unmounts Canvas. View preference is intentionally not restored across reloads.
- Arabic RTL and English LTR have independent dictionaries, metadata, HTML language roots and self-referencing URLs. Both light and dark themes are designed intentionally.
- All important headings, descriptions, FAQ answers, navigation and structured data are server-rendered. The 3D environment is illustrative, not a property for sale.
- Geography/availability are left to actual platform listings; no exclusive territory, fake inventory, statistics, reviews or verified-listing claims are invented.

```text
src/app/(landing)/[locale]/  Localized root, landing route and privacy
src/components/house/       Server story, client controller and 3D interior
src/components/layout/      Responsive navigation
src/components/sections/    Real platform screenshot tabs
src/components/theme/       Persistent theme provider
src/config/site.ts          Origin, platform and business contacts
src/lib/                    Locale and SEO helpers
src/messages/               Arabic / English copy
src/app/house.css            Immersive and simple-view layouts
src/app/platform.css         Default mobile-first real estate presentation
src/app/sitemap.ts           Localized public URLs and language alternates
src/app/robots.ts            Crawl rules and sitemap reference
src/app/llms.txt/route.ts    First-party brand/source information
assets/source/              Original local logo source for asset regeneration
public/images/              Brand assets, actual platform captures and imagery
scripts/                    Asset pipeline and HTTP verification
 tests/                     Dictionary, scope and concept checks
```

## SEO and GEO

Separate Arabic and English titles/descriptions, reciprocal ar/en/x-default hreflang, canonical URLs, localized social metadata, sitemap and robots. JSON-LD describes the organization, website, localized page and visible FAQ; it does not fabricate ratings, prices, addresses or local search functionality. FAQ markup does not guarantee commercial FAQ rich results. `llms.txt` documents the brand and its relationship to WordPress; it does not guarantee AI recommendations.

## Validation

```powershell
npm run lint
npm run typecheck
npm test
npm run build
# With a server already running:
npm run audit:local
```

For another origin:

```powershell
$env:TEST_URL='https://the-deployment.vercel.app'
$env:SITE_URL='https://the-deployment.vercel.app'
npm run audit:local
```

The HTTP audit checks both locales, eight room stages, one H1, metadata, reciprocal alternates, JSON-LD/visible FAQ agreement, redirects, unsupported-locale 404, privacy, sitemap, robots, LLMs and asset responses. It writes an ignored local report under `reports/`.

## Assets and privacy

The official Buyutat mark and bilingual lettering are retained. Locally served IBM Plex Sans Arabic / Manrope fonts, original code-built house geometry and procedural textures complement the brand. City imagery and real platform screenshots came from the existing official site; see `public/images/README.txt` for provenance and reconfirm reuse rights before any broader campaign.

There are no forms, analytics, ads or account management in this app. Theme and simple-view preferences are stored locally. If analytics, forms or other collection are added later, revise the localized privacy copy accordingly.
