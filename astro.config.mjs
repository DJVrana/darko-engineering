import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { languages, defaultLang, pages } from './src/i18n/config.ts';
import { business, launchIssues } from './src/data/business.ts';
import { openReviewNotes } from './src/data/legal.ts';
import { teamGaps } from './src/data/team.ts';
import { site as siteSettings } from './src/data/site.ts';

// PREVIEW=1 builds flat .html files with relative links, so the site can be
// previewed as a Claude artifact. Production builds use clean URLs (/usluge/).
const preview = process.env.PREVIEW === '1';

// TODO: set the real domain once it is bought, e.g. SITE_URL=https://www.darko-engineering.hr
// Without SITE_URL no sitemap is written and robots.txt has no Sitemap line.
const site = process.env.SITE_URL || undefined;
// Sub-path the site is served under, e.g. SITE_BASE=/darko-engineering on GitHub Pages. Empty = domain root.
const base = process.env.SITE_BASE || undefined;
const basePrefix = (base || '/').replace(/\/?$/, '/');
// STAGING=1: test deployment. No sitemap; every page noindex; robots.txt disallows all.
const staging = process.env.STAGING === '1';

// ---- sitemap helpers ------------------------------------------------------------
// Does a collection contain anything published? (drafts and the example never are)
const isPublished = (file) => {
  const txt = fs.readFileSync(file, 'utf8');
  return !/^draft:\s*true/m.test(txt) && !/^example:\s*true/m.test(txt);
};
const hasProjects = fs.readdirSync('src/content/projects').some((f) => /\.ya?ml$/.test(f) && isPublished(path.join('src/content/projects', f)));
const hasArticles = fs.readdirSync('src/content/blog', { withFileTypes: true })
  .some((d) => d.isDirectory() && fs.existsSync(path.join('src/content/blog', d.name, 'meta.yaml')) && isPublished(path.join('src/content/blog', d.name, 'meta.yaml')));

/** Split a clean path into { lang, page, rest }, e.g. /de/projekte/x/ -> de, projects, x/ */
function parsePath(pathname) {
  if (pathname.startsWith(basePrefix)) pathname = '/' + pathname.slice(basePrefix.length);
  const parts = pathname.split('/').filter(Boolean);
  const lang = languages.includes(parts[0]) && parts[0] !== defaultLang ? parts.shift() : defaultLang;
  const slug = parts.shift() ?? '';
  const page = Object.keys(pages).find((k) => pages[k][lang] === slug);
  return page ? { lang, page, rest: parts.join('/') } : null;
}
const buildPath = (lang, page, rest) => {
  const parts = [lang === defaultLang ? '' : lang, pages[page][lang], rest].filter(Boolean);
  return '/' + parts.join('/') + (parts.length ? '/' : '');
};
const withBase = (p) => basePrefix + p.replace(/^\//, '');
const builtExists = (p) => fs.existsSync(path.join('dist', p, 'index.html'));

// ---- launch check ---------------------------------------------------------------
// Every build lists what is still missing. `npm run build:launch` (LAUNCH=1) stops the
// build while anything mandatory is missing, so an unfinished site cannot go live by accident.
const launchCheck = {
  name: 'launch-check',
  hooks: {
    'astro:build:start': ({ logger }) => {
      if (preview) return;
      const notes = openReviewNotes();
      const issues = launchIssues([
        ...(notes ? [{ level: 'error', item: `${notes} open notes in the legal drafts`, where: 'src/data/legal.ts' }] : []),
        ...teamGaps().map((g) => ({ level: 'warning', item: `Team profile: ${g}`, where: 'src/data/team.ts' })),
        ...(siteSettings.formEndpoint ? [] : [{ level: 'warning', item: 'Contact form not connected (sends nothing)', where: 'src/data/site.ts (formEndpoint)' }]),
      ]);
      const errors = issues.filter((i) => i.level === 'error');
      if (!issues.length) { logger.info('Launch check: everything required is in place.'); return; }
      logger.warn(`Launch check: ${errors.length} required item(s) missing, ${issues.length - errors.length} warning(s). This build is NOT ready to go live.`);
      for (const i of issues) logger.warn(`  ${i.level === 'error' ? 'MISSING' : 'warning'}  ${i.item}  ->  ${i.where}`);
      if (process.env.LAUNCH === '1' && errors.length) {
        throw new Error(`Launch build stopped: ${errors.length} required item(s) missing (see list above and docs/launch-checklist.md).`);
      }
    },
  },
};

export default defineConfig({
  site,
  base,
  integrations: [launchCheck, ...(site && !preview && !staging ? [sitemap({
    filter: (url) => {
      const p = new URL(url).pathname;
      if (p.includes('/404')) return false;
      const parsed = parsePath(p);
      // empty sections stay out of the sitemap until they have real content
      if (parsed && !parsed.rest && parsed.page === 'projects' && !hasProjects) return false;
      if (parsed && !parsed.rest && parsed.page === 'blog' && !hasArticles) return false;
      // legal pages only once their final text has been reviewed
      if (parsed && parsed.page === 'imprint' && !business.legal.imprintReviewed) return false;
      if (parsed && parsed.page === 'privacy' && !business.legal.privacyReviewed) return false;
      return true;
    },
    // hreflang alternates for every language version that exists, x-default = English
    serialize: (item) => {
      const parsed = parsePath(new URL(item.url).pathname);
      if (!parsed) return item;
      const links = languages
        .map((l) => ({ lang: l, p: buildPath(l, parsed.page, parsed.rest) }))
        .filter(({ p }) => builtExists(p))
        .map(({ lang, p }) => ({ lang, url: new URL(withBase(p), site).href }));
      const xd = links.find((l) => l.lang === 'en') ?? links[0];
      if (links.length > 1) item.links = [...links, { lang: 'x-default', url: xd.url }];
      return item;
    },
  })] : [])],
  markdown: {
    // Code blocks use CSS variables so they follow the site's colours (see global.css).
    shikiConfig: { theme: 'css-variables', wrap: false },
  },
  build: {
    format: preview ? 'file' : 'directory',
    // Stylesheets go to cached /_astro/*.css files; only very small ones are inlined.
    inlineStylesheets: 'auto',
    // The artifact preview host reserves names starting with "_", so previews use assets/.
    assets: preview ? 'assets' : '_astro',
  },
});
