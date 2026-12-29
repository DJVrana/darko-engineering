// ============================================================================
// Business information: the ONE place for company and contact details.
//
// Rules:
// - `null` means "not provided yet". Never put example or dummy values here.
// - Missing values are shown as marked placeholders only in preview builds
//   (PREVIEW=1 / SHOW_DRAFTS=1). Production builds leave them out entirely.
// - `npm run build:launch` refuses to build while anything mandatory is missing
//   or the legal texts are not marked as reviewed (see launchIssues below).
// Full list of what is needed and from whom: docs/launch-checklist.md
// ============================================================================

export type Country = 'HR' | 'DE' | 'AT' | 'CH' | 'SI' | 'other';

export const business = {
  /** Name shown in the header, footer and texts. Confirmed (it is the site's brand). */
  displayName: 'Darko Engineering',

  /** Exact registered name ("tvrtka" / "Firma"), as in the court or crafts register. */
  legalName: null as string | null,
  /** Legal form as registered, e.g. "obrt", "j.d.o.o.", "d.o.o.". */
  legalForm: null as string | null,
  /** Country of establishment. Decides which law applies to the legal notice. */
  country: null as Country | null,
  /** Registered address (seat of the business). */
  address: {
    street: null as string | null,
    postalCode: null as string | null,
    city: null as string | null,
  },
  /** Register the business is entered in, and its number (e.g. court register + MBS, or crafts register + MBO). */
  register: {
    name: null as string | null,
    number: null as string | null,
  },
  /** National tax number (for Croatia: OIB). */
  taxId: null as string | null,
  /** VAT identification number, if VAT-registered (for Croatia: HR + OIB). `false` = confirmed not VAT-registered. */
  vatId: null as string | null | false,
  /** Persons authorised to represent the business (owner, director / Uprava). */
  representatives: null as string | null,
  /** Share capital, only for companies (d.o.o., j.d.o.o.). `false` = not applicable (e.g. obrt). */
  shareCapital: null as string | null | false,
  /** Regulated profession / chamber membership, if any (e.g. authorised engineer). `false` = not applicable. */
  profession: null as { title: string; chamber: string; country: string } | null | false,

  /** Public contact details. */
  email: 'darko.projektiranje@gmail.com' as string | null,
  /** Phone as displayed, e.g. "+385 1 234 5678". The tel: link is derived from it. */
  phone: null as string | null,

  /** Website domain: set with the SITE_URL environment variable at build time (not here). */

  /** Languages enquiries are answered in. Shown on the Contact page. */
  contactLanguages: { value: ['hr', 'de', 'en'] as const, confirmed: false },
  /** Markets the business works for. Shown on the Contact and About pages. */
  markets: { value: ['DE', 'AT', 'CH', 'HR'] as const, confirmed: false },

  /** Service providers needed for the privacy policy. */
  hosting: { provider: null as string | null, location: null as string | null },
  emailProvider: null as string | null,
  /** Data protection officer, if one is appointed. `false` = none appointed (confirm with the lawyer). */
  dpo: null as string | null | false,

  /** Set to true only after the final text has been reviewed by a qualified person. */
  legal: {
    imprintReviewed: false,
    privacyReviewed: false,
    /** Date of the reviewed version, shown on the pages, e.g. "2027-01-15". */
    version: null as string | null,
  },
};

export const tel = (phone: string) => phone.replace(/[^\d+]/g, '');

/** Preview builds show missing data as marked placeholders; production never does. */
export const isPreviewBuild = process.env.PREVIEW === '1' || process.env.SHOW_DRAFTS === '1';

export type Issue = { level: 'error' | 'warning'; item: string; where: string };

/** Everything still missing before launch. Used by the build (and build:launch) and the checklist. */
export function launchIssues(extra: Issue[] = []): Issue[] {
  const b = business;
  const out: Issue[] = [];
  const need = (ok: unknown, item: string, where = 'src/data/business.ts') => {
    if (ok === null || ok === undefined || ok === '') out.push({ level: 'error', item, where });
  };
  need(b.legalName, 'Registered legal name');
  need(b.legalForm, 'Legal form');
  need(b.country, 'Country of establishment');
  need(b.address.street && b.address.postalCode && b.address.city ? 1 : null, 'Registered address');
  need(b.register.name && b.register.number ? 1 : null, 'Register and registration number');
  need(b.taxId, 'Tax number (OIB)');
  need(b.vatId, 'VAT ID, or false if not VAT-registered');
  need(b.representatives, 'Authorised representative(s)');
  need(b.shareCapital, 'Share capital, or false if not a company');
  need(b.profession, 'Regulated profession / chamber, or false if not applicable');
  need(b.email, 'Contact e-mail');
  need(b.phone, 'Phone number');
  need(b.hosting.provider, 'Hosting provider (privacy policy)');
  need(b.emailProvider, 'E-mail provider (privacy policy)');
  need(b.dpo, 'Data protection officer, or false if none');
  if (!b.contactLanguages.confirmed) out.push({ level: 'error', item: 'Confirm enquiry languages', where: 'src/data/business.ts (contactLanguages.confirmed)' });
  if (!b.markets.confirmed) out.push({ level: 'error', item: 'Confirm markets', where: 'src/data/business.ts (markets.confirmed)' });
  if (!b.legal.imprintReviewed) out.push({ level: 'error', item: 'Legal notice reviewed by a qualified person', where: 'src/data/business.ts (legal.imprintReviewed)' });
  if (!b.legal.privacyReviewed) out.push({ level: 'error', item: 'Privacy policy reviewed by a qualified person', where: 'src/data/business.ts (legal.privacyReviewed)' });
  need(b.legal.version, 'Date of the reviewed legal texts', 'src/data/business.ts (legal.version)');
  if (!process.env.SITE_URL) out.push({ level: 'error', item: 'Website domain', where: 'SITE_URL environment variable' });
  return [...out, ...extra];
}
