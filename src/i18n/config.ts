// Single source of truth for languages and page URLs.
// Croatian is the default language and lives at the site root;
// German and English live under /de/ and /en/ with translated slugs.

export const languages = ['hr', 'de', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'hr';

export const langLabels: Record<Lang, string> = { hr: 'HR', de: 'DE', en: 'EN' };
export const langNames: Record<Lang, string> = { hr: 'Hrvatski', de: 'Deutsch', en: 'English' };

export const pages = {
  home:     { hr: '',         de: '',          en: '' },
  services: { hr: 'usluge',   de: 'leistungen', en: 'services' },
  projects: { hr: 'projekti', de: 'projekte',   en: 'projects' },
  training: { hr: 'edukacija', de: 'schulungen', en: 'training' },
  blog:     { hr: 'blog',     de: 'blog',       en: 'blog' },
  about:    { hr: 'o-nama',   de: 'ueber-uns',  en: 'about' },
  contact:  { hr: 'kontakt',  de: 'kontakt',    en: 'contact' },
  imprint:  { hr: 'impresum', de: 'impressum',  en: 'legal-notice' },
  privacy:  { hr: 'zastita-podataka', de: 'datenschutz', en: 'privacy-policy' },
} as const;

export type PageKey = keyof typeof pages;

// Order of items in the main navigation. 'contact' is rendered as the gold button.
export const navOrder: PageKey[] = ['home', 'services', 'projects', 'training', 'blog', 'about'];
