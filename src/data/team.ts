// Team profiles for the About page. Only real, confirmed information goes here.
// Empty fields are left out of the production site and shown as marked placeholders in previews.
// Photo: put the file in public/team/ (e.g. public/team/darko.jpg) and set photo: 'team/darko.jpg'
// (portrait 4:5, at least 800 px wide).
import type { Lang } from '../i18n/config';

type L<T> = Record<Lang, T>;
export interface Member {
  id: string;
  firstName: string;
  lastName: string;            // TODO
  /** Professional title or degree, exactly as held (e.g. "mag. ing. el."). Leave empty until confirmed:
   *  "Ingenieur" is a protected title in Germany and Austria. */
  title: string;               // TODO
  photo: string;               // TODO
  role: L<string>;             // TODO specialization, e.g. "EPLAN-Schaltschrankplanung"
  bio: L<string>;              // TODO short biography, two or three sentences
  expertise: L<string[]>;      // TODO areas of expertise
}

const empty = () => ({ hr: '', de: '', en: '' });
const emptyList = () => ({ hr: [], de: [], en: [] });

export const team: Member[] = [
  { id: 'darko', firstName: 'Darko', lastName: '', title: '', photo: '', role: empty(), bio: empty(), expertise: emptyList() },
  { id: 'srecko', firstName: 'Srečko', lastName: '', title: '', photo: '', role: empty(), bio: empty(), expertise: emptyList() },
];

/** Missing profile fields (warnings for the launch check). */
export const teamGaps = () => team.flatMap((m) =>
  [['lastName', m.lastName], ['photo', m.photo], ['role', m.role.hr], ['bio', m.bio.hr], ['expertise', m.expertise.hr.length ? 'x' : '']]
    .filter(([, v]) => !v).map(([k]) => `${m.firstName}: ${k}`));
