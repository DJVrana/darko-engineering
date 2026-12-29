// Schematic pages shown in the slideshow on service pages. Each page has a dark version
// (recoloured for the site), a light version (original colours, for the full-size view on
// white) and the original PDF. Captions are i18n keys (alt, cap). Replace the repeated sample
// with the real pages as they arrive.
import type { ServiceKey } from './services';

export interface SchemePage { dark: string; light: string; pdf: string; prefix: string; w: number; h: number }

const sample: SchemePage = {
  dark: 'sheme/industrijska-automatizacija-pogon.svg',
  light: 'sheme/industrijska-automatizacija-pogon-original.svg',
  pdf: 'sheme/industrijska-automatizacija-pogon.pdf',
  prefix: 'sp.ind.sch',
  w: 842,
  h: 595,
};

export const schemes: Partial<Record<ServiceKey, SchemePage[]>> = {
  ind: [sample, sample, sample, sample, sample],
};
