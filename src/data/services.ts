// Service detail pages (/usluge/<slug>/, /de/leistungen/<slug>/, /en/services/<slug>/).
// Texts live in i18n under sp.<key>.*; `scope` lists the i18n keys of the "what is included" list.
import type { Lang } from '../i18n/config';
import { itemHref, itemPath } from '../i18n/utils';

export type ServiceKey = 'bms' | 'ind' | 'knx' | 'eplan' | 'pwr' | 'ats' | 'pfc' | 'relay';
export interface ServiceDef {
  key: ServiceKey;
  slug: Record<Lang, string>;
  scope: string[];
  /** value of the service select in the contact form */
  form: string;
  /** inner SVG markup of the 52×52 line icon */
  icon: string;
}

const keys = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}.i${i + 1}`);

export const icons: Record<ServiceKey, string> = {
  bms: '<path d="M8 46V20L26 6l18 14v26Z"/><rect x="18" y="26" width="16" height="12"/><path d="M22 30h8M22 34h5"/>',
  ind: '<rect x="8" y="10" width="36" height="32" rx="2"/><path d="M8 20h36M14 28h4M14 34h4M24 28h14M24 34h14"/>',
  knx: '<path d="M8 46V22L26 8l18 14v24Z"/><path d="M8 34h6M20 34h3M29 34h3M38 34h6"/><circle cx="17" cy="34" r="3"/><circle cx="26" cy="34" r="3"/><circle cx="35" cy="34" r="3"/>',
  eplan: '<rect x="10" y="6" width="32" height="40" rx="2"/><path d="M16 16h20M16 22h8M28 22v10M20 22v10h16M16 38h10"/><circle cx="36" cy="38" r="3"/>',
  pwr: '<path d="M6 14h40" style="stroke-width:4"/><path d="M14 14v28M26 14v28M38 14v28M10 24l8 10M18 24l-8 10M22 24l8 10M30 24l-8 10M34 24l8 10M42 24l-8 10"/>',
  ats: '<circle cx="16" cy="12" r="3"/><circle cx="36" cy="12" r="3"/><circle cx="26" cy="38" r="3"/><path d="M26 35 17 15M26 41v7M16 4v5M36 4v5"/>',
  pfc: '<path d="M26 4v18M12 22h28M12 30h28M26 30v18"/>',
  relay: '<rect x="10" y="12" width="32" height="28" rx="2"/><path d="M16 12V8M22 12V8M28 12V8M34 12V8M16 44v-4M22 44v-4M28 44v-4M34 44v-4"/><rect x="16" y="19" width="14" height="8"/><circle cx="36" cy="23" r="2"/>',
};

export const services: ServiceDef[] = [
  { key: 'bms', slug: { hr: 'automatizacija-zgrada', de: 'gebaeudeautomation', en: 'building-automation' }, scope: keys('sp.bms', 6), form: 'bms', icon: icons.bms },
  { key: 'ind', slug: { hr: 'industrijska-automatizacija', de: 'industrieautomation', en: 'industrial-automation' }, scope: keys('sp.ind', 6), form: 'ind', icon: icons.ind },
  { key: 'knx', slug: { hr: 'knx-sustavi', de: 'knx-systeme', en: 'knx-systems' }, scope: keys('sp.knx', 6), form: 'knx', icon: icons.knx },
  { key: 'eplan', slug: { hr: 'eplan-projektiranje', de: 'eplan-schaltschrankplanung', en: 'eplan-cabinet-design' }, scope: keys('srv.eplan', 7), form: 'eplan', icon: icons.eplan },
  { key: 'pwr', slug: { hr: 'energetski-razvodni-ormari', de: 'energieverteilungen', en: 'power-switchboards' }, scope: keys('srv.pwr', 4), form: 'pwr', icon: icons.pwr },
  { key: 'ats', slug: { hr: 'automatske-izmjene-napajanja', de: 'netzumschaltung-ats', en: 'automatic-transfer-switches' }, scope: keys('srv.ats', 4), form: 'ats', icon: icons.ats },
  { key: 'pfc', slug: { hr: 'kompenzacija-jalove-snage', de: 'blindleistungskompensation', en: 'power-factor-correction' }, scope: keys('srv.pfc', 3), form: 'pfc', icon: icons.pfc },
  { key: 'relay', slug: { hr: 'smart-releji', de: 'kleinsteuerungen', en: 'smart-relays' }, scope: keys('sp.relay', 4), form: 'relay', icon: icons.relay },
];

export const serviceByKey = (k: ServiceKey) => services.find((s) => s.key === k)!;
export const servicePath = (k: ServiceKey, lang: Lang) => itemPath('services', serviceByKey(k).slug[lang], lang);
export const serviceHref = (k: ServiceKey, toLang: Lang, fromLang: Lang = toLang) => itemHref('services', serviceByKey(k).slug[toLang], toLang, fromLang);
