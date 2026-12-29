import { defaultLang, pages, type Lang, type PageKey } from './config';
import hr from './hr.json';
import de from './de.json';
import en from './en.json';

const dict: Record<Lang, Record<string, string>> = { hr, de, en };

/** Translate a key. Falls back to Croatian, then to the key itself, so a
 *  missing translation is visible but never breaks the page. */
export function t(lang: Lang, key: string): string {
  return dict[lang][key] ?? dict[defaultLang][key] ?? key;
}

/** Base path the site is served under: '/' on its own domain, e.g. '/darko-engineering/'
 *  on GitHub Pages (set with SITE_BASE at build time). Always ends with '/'. */
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');

/** Clean public URL of a page, e.g. /usluge/, /de/leistungen/, /en/ (with the base path in front) */
export function routePath(page: PageKey, lang: Lang): string {
  const parts = [lang === defaultLang ? '' : lang, pages[page][lang]].filter(Boolean);
  return BASE + parts.join('/') + (parts.length ? '/' : '');
}

const preview = process.env.PREVIEW === '1';

/** File the page is written to in a PREVIEW build, e.g. de/leistungen.html */
function previewFile(page: PageKey, lang: Lang): string {
  const slug = pages[page][lang];
  if (!slug) return lang === defaultLang ? 'index.html' : `${lang}.html`;
  return (lang === defaultLang ? '' : `${lang}/`) + `${slug}.html`;
}

/** Link from the current page to another page. Clean absolute URLs in
 *  production; relative .html links in a preview build. */
export function href(to: PageKey, toLang: Lang, fromLang: Lang, hash = ''): string {
  if (!preview) return routePath(to, toLang) + hash;
  const target = previewFile(to, toLang);
  const fromDir = fromLang === defaultLang ? '' : `${fromLang}/`;
  if (fromDir && target.startsWith(fromDir)) return target.slice(fromDir.length) + hash;
  return (fromDir ? '../' : '') + target + hash;
}

/** Clean public URL of a project detail page, e.g. /projekti/my-slug/ or /de/projekte/my-slug/ */
export function projectPath(slug: string, lang: Lang): string {
  return `${routePath('projects', lang)}${slug}/`;
}

/** Link to a project detail page (see href for the preview logic). */
export function projectHref(slug: string, toLang: Lang, fromLang: Lang): string {
  if (!preview) return projectPath(slug, toLang);
  const target = (toLang === defaultLang ? '' : `${toLang}/`) + `${pages.projects[toLang]}/${slug}.html`;
  const fromDir = fromLang === defaultLang ? '' : `${fromLang}/`;
  if (fromDir && target.startsWith(fromDir)) return target.slice(fromDir.length);
  return (fromDir ? '../' : '') + target;
}

/** Link to a file in public/, e.g. assetHref('projects/x/cover.jpg', lang) */
export function assetHref(path: string, fromLang: Lang, extraDepth = 0): string {
  const clean = path.replace(/^\/+/, '');
  if (!preview) return `${BASE}${clean}`;
  return '../'.repeat((fromLang === defaultLang ? 0 : 1) + extraDepth) + clean;
}

/** Clean URL of an item inside a section, e.g. itemPath('blog', 'x', 'de') -> /de/blog/x/ */
export function itemPath(section: PageKey, slug: string, lang: Lang): string {
  return `${routePath(section, lang)}${slug}/`;
}

/** Link to an item page inside a section (blog article, project), preview-aware. */
export function itemHref(section: PageKey, slug: string, toLang: Lang, fromLang: Lang): string {
  if (!preview) return itemPath(section, slug, toLang);
  const target = (toLang === defaultLang ? '' : `${toLang}/`) + `${pages[section][toLang]}/${slug}.html`;
  const fromDir = fromLang === defaultLang ? '' : `${fromLang}/`;
  if (fromDir && target.startsWith(fromDir)) return target.slice(fromDir.length);
  return (fromDir ? '../' : '') + target;
}
