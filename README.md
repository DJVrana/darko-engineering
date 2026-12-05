# Darko Engineering web

Static website built with [Astro](https://astro.build). The output is plain HTML and CSS, with no framework code in the browser.

## Running it

```bash
npm install
npm run dev       # local development at http://localhost:4321
npm run build     # production build in dist/
```

## Languages and URLs

Croatian is the default language and lives at the site root. German and English live under `/de/` and `/en/`, with translated URLs:

| Page     | HR           | DE              | EN            |
|----------|--------------|-----------------|---------------|
| Home     | `/`          | `/de/`          | `/en/`        |
| Services | `/usluge/`   | `/de/leistungen/` | `/en/services/` |
| Projects | `/projekti/` | `/de/projekte/` | `/en/projects/` |
| Training | `/edukacija/`| `/de/schulungen/` | `/en/training/` |
| Blog     | `/blog/`     | `/de/blog/`     | `/en/blog/`   |
| About    | `/o-nama/`   | `/de/ueber-uns/` | `/en/about/`  |
| Contact  | `/kontakt/`  | `/de/kontakt/`  | `/en/contact/` |

- URLs: `src/i18n/config.ts`
- Texts: `src/i18n/hr.json`, `de.json`, `en.json`. A missing translation falls back to Croatian.
- Every page gets `hreflang` links automatically. Set `SITE_URL` (or `site` in `astro.config.mjs`) once the domain exists.

## Structure

```
src/
  pages/[...path].astro   one route that generates every page in every language
  views/                  one file per page (Home, Services, Projects, ...)
  layouts/BaseLayout      <head>, fonts, header, footer, scroll reveals
  components/             Header, LangSwitch, Footer, Button, PageHeader,
                          Breadcrumbs, SectionHeading, ServiceList, DocIndex,
                          ContactCta, Card, RelaysPanel, AtsDiagram, WorkInProgress
  styles/tokens.css       colours, easing, layout width
  styles/global.css       all styles
  data/business.ts        company, legal and contact details (one place, null = missing)
  data/legal.ts           draft legal notice and privacy policy texts (HR/DE/EN)
  data/site.ts            form settings, smart relay site link
```

## Adding a page

1. Add the key and its three slugs to `pages` in `src/i18n/config.ts` (and to `navOrder` if it belongs in the menu).
2. Create the view in `src/views/`.
3. Map it in `views` in `src/pages/[...path].astro`.
4. Add the `nav.*` and `page.*` texts to the three JSON files.

## Projects

Each project is one YAML file in `src/content/projects/`. The file name is the URL slug:
`razvodni-ormar-graz.yaml` becomes `/projekti/razvodni-ormar-graz/`, `/de/projekte/razvodni-ormar-graz/`
and `/en/projects/razvodni-ormar-graz/`.

1. Copy `src/content/projects/_example-project.yaml` to `<slug>.yaml` (no leading underscore).
2. Delete the `draft: true` and `example: true` lines.
3. Fill in the shared data once: `category`, `code`, `year`, `technologies`, `specs`, `relatedServices`.
4. Write the texts under `text.hr`, `text.de`, `text.en`. A language you leave out simply has no
   page for that project; the language switch then goes to the projects overview instead.
5. Put photos in `public/projects/<slug>/` and reference them as `projects/<slug>/cover.jpg`
   in `cover` and `gallery`.
6. `npm run build`. The schema in `src/content.config.ts` stops the build if a field is wrong.

Only fields that have data are shown. Leave out any specification you don't have.
The projects page shows the "Selected projects coming soon" empty state until at least one
published project exists.

Drafts and the development example never appear in a production build. To review them locally:
`SHOW_DRAFTS=1 npm run dev`.

## Blog

Articles live in `src/content/blog/`, one folder per article. The folder name is the URL slug.

```
src/content/blog/eplan-electric-p8/
  meta.yaml   shared data, written once
  hr.md       Croatian text
  de.md       German text
  en.md       English text
  cover.jpg   optional cover image (optimized to WebP at build time)
```

### Add an article
1. Copy `src/content/blog/_example-article/` to a new folder, e.g. `eplan-electric-p8/`
   (no leading underscore). The example shows every feature: headings, lists, tables,
   diagrams, code blocks and notes.
2. In `meta.yaml` set `category`, `published` (YYYY-MM-DD), `relatedServices` and,
   only if Darko or Srečko wrote or approved it, `author: darko` / `author: srecko`.
   Keep `draft: true` while writing and delete the `example` line.
3. In each language file set `title`, `description` (about 150 characters, used for search
   engines and the card) and `keywords` (used by the on-site search). Optional: `slug` for a
   translated URL, e.g. `slug: eplan-electric-p8-einfuehrung` in `de.md`.
4. Write the article in Markdown below the frontmatter.

### Translate
Add the missing `hr.md`, `de.md` or `en.md`. A language without a file has no page for that
article; the language switch then goes to that language's blog overview.

### Edit
Change the Markdown file and set `updated:` in `meta.yaml`. It is shown on the page and used
in the structured data.

### Publish
Delete `draft: true` from `meta.yaml` and build. Have the technical content checked first.
To review drafts locally: `SHOW_DRAFTS=1 npm run dev`.

### Writing features
- `##` and `###` headings build the table of contents automatically.
- Tables scroll sideways on phones.
- Code blocks: ```` ```text ```` (or `js`, `python`, ...) are highlighted in the site colours.
- Notes: wrap Markdown in `<div class="note">`, `<div class="note note-warn">` (warning) or
  `<div class="note note-tip">` (best practice). Leave an empty line after the opening and
  before the closing tag so the Markdown inside is processed.
- Diagrams: `<figure class="diagram">` with an inline `<svg>` or an `<img>`, plus `<figcaption>`.
  Wide diagrams scroll on phones. Images placed next to the Markdown file can be used as
  `![Alt text](./schematic.png)` and are optimized at build time.

Planned topics are listed in `docs/blog-topics.md`. None are published automatically.

### SEO
Every page has a canonical URL, `hreflang` links, Open Graph tags and (articles) TechArticle and
BreadcrumbList structured data. Set `SITE_URL` (or `site` in `astro.config.mjs`) to the real
domain so these become absolute URLs.

## Contact form

`src/components/ContactForm.astro` validates in the browser (required fields, email, phone format,
PDF/DWG/ZIP only, size limit from `site.maxUploadMB`, privacy consent) and has a hidden spam trap.
Settings live in `src/data/site.ts`, including `privacyMode` (consent checkbox or information notice, to be decided in the legal review). The privacy link goes to the privacy policy page in the visitor's language.

While `formEndpoint` is empty, a correctly filled form tells the visitor that nothing was sent.
Once a backend is chosen, set `formEndpoint`; the form then POSTs `multipart/form-data` and shows
success or error based on the response. The backend must repeat every check server-side.

## Fonts, icons, sitemap

- **Fonts** are self-hosted (no Google requests): WOFF2 files in `src/assets/fonts/`, Latin and
  Latin Extended subsets (č ć đ š ž, ä ö ü ß), declared in `src/styles/fonts.css` with
  `font-display: swap` and metric-matched fallbacks. The layout preloads Archivo and Plex Sans 400
  (plus the Latin Extended files on Croatian pages). Licences: SIL OFL, included next to the files.
- **Favicons** are generated from `public/favicon.svg` (the logo): `node scripts/make-favicons.mjs`
  writes favicon.ico, the PNG sizes and `site.webmanifest`.
- **Sitemap and robots.txt**: `@astrojs/sitemap` runs only when `SITE_URL` is set, e.g.
  `SITE_URL=https://www.example.hr npm run build`. Each URL lists its HR/DE/EN alternates with
  x-default = English. The 404 page, drafts and the development examples are never included; the
  Projects and Blog index pages are added automatically once something is published there.
  `robots.txt` allows everything and points to the sitemap once the domain is known.
- **CSS** is written to one cached file in `/_astro/` (hashed name, safe to cache for a year).
- **404**: `src/pages/404.astro` (trilingual, not indexed). Most hosts serve `404.html` automatically.

## SEO

- **Titles and descriptions** of the 7 main pages live in the dictionaries as `seo.<page>.title`
  (written in full, including "| Darko Engineering") and `seo.<page>.desc`. Aim for about
  60 characters per title and 120 to 160 per description. Project and article pages take their
  title and description from their own content files automatically.
- **Empty sections**: the Projects and Blog overviews are `noindex` and left out of the sitemap
  until at least one real (not draft, not example) entry exists in that language. Nothing to switch.
- **Structured data**: homepages carry `Organization` and `WebSite`, subpages and projects a
  `BreadcrumbList`, articles `TechArticle`. Only verified facts are published: no address, phone,
  legal form, titles, reviews or certifications. The e-mail address is added automatically once
  it is entered in `src/data/business.ts`.
- **German language hint**: on the Croatian homepage, visitors whose browser prefers German see a
  small dismissible note linking to /de/ (once per browser session, no cookies, no redirect).
  To preview it in any browser, open the homepage with `?langhint`.

## Ambient animations

Very quiet background activity, so the site feels like a live circuit. Each page has its own concept.

- Styles: `src/styles/ambient.css`. Components: `src/components/ambient/` (`HeroSignal`, `ZoneFrame`, `LogicRail`).
- A section opts in with `data-amb="<variant>"`: `hero` (signal on the drafting grid), `rows` (gleam along
  the service row dividers), `zones` (drawing-frame zone markers), `logic` (function-block network in the
  smart relay panel), `cta` (pulse along the contact block rule).
- Only `transform` and `opacity` are animated. Effects pause when their section is off screen (and the hero
  also in background tabs), are weaker on phones, and are switched off entirely with "reduce motion".
- Intensity is set by the colour alphas in `ambient.css` (e.g. `.amb-trace`, `.amb-vline`, `.amb-hero{opacity}`).
- Inner pages:
  - `SheetGlow` lays timed highlights exactly on a drawing (coordinates in the SVG's viewBox units), used on
    the control circuit and distribution board (Services), Europe diagram (About), function-block diagram
    (Training), drawing set (Projects) and notebook (Blog). Each sequence follows the drawing's own logic.
  - `HeadAmbient` + `AmbientRuntime` drive the page-header signals on the drafting grid:
    `bus` (Services), `meet` (About), `glim-a` (Projects), `glim-b` (Blog), `glim-c` (Contact).
  - CSS-only effects via `data-amb`: `svc-pair`, `svc-docs`, `team`, `rail`, `tr-ov`, `ctrl`, `pcards`, `acards`.
  - Nothing runs inside the contact form, the training simulator or article text.

## Hosting on GitHub Pages (test version)

The workflow `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

1. Repository → Settings → Pages → Source: **GitHub Actions** (once).
2. Push to `main`. After about a minute the site is at `https://<user>.github.io/<repository>/`.

It is published as a **test version** (`STAGING=1`): every page is `noindex, nofollow` and
`robots.txt` blocks crawlers, so it does not appear in search results while the business details
and legal texts are unfinished. `SITE_BASE` makes all links work under the `/<repository>/` sub-path.

For the real launch on the own domain: in the workflow remove `SITE_BASE` and `STAGING`, set
`SITE_URL` to the domain, replace `npm run build` with `npm run build:launch`, and enter the
domain under Settings → Pages → Custom domain.

## Business details, legal pages and launch safety

- All company and contact details live in `src/data/business.ts`. `null` means "not provided":
  never enter example values. Missing details are shown as marked placeholders only in preview
  builds; production builds leave them out (no fake e-mail or phone anywhere).
- Legal notice (`/impresum/`, `/de/impressum/`, `/en/legal-notice/`) and privacy policy
  (`/zastita-podataka/`, `/de/datenschutz/`, `/en/privacy-policy/`) are drafts in `src/data/legal.ts`.
  Until `legal.imprintReviewed` / `legal.privacyReviewed` are `true`, production shows only
  "This page is being prepared", the pages are `noindex` and they are left out of the sitemap.
  The preview shows the full draft with missing values and review notes marked.
- Every build prints a launch check. `npm run build:launch` stops with an error while anything
  required is missing. Use it for the real deployment.
- What is needed, from whom, and where it goes: [`docs/launch-checklist.md`](docs/launch-checklist.md).

## Before going live

- [ ] Everything in `docs/launch-checklist.md`, then `SITE_URL=… npm run build:launch` succeeds
- [ ] Link to the smart relay site in `src/data/site.ts` (or keep the Training link)
- [ ] Form backend chosen and `formEndpoint` set (Phase 3B)
- [ ] Long cache headers for `/_astro/*` and gzip/brotli compression on the host
- [ ] German texts reviewed by a native speaker from the field

`npm run build:preview` produces a flat version with relative links (including drafts and examples), used only for previewing as a Claude artifact.
