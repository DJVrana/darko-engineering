# Launch checklist: what Darko needs to provide

Every build prints what is still missing. `npm run build:launch` refuses to build until all
required items below are done, so an unfinished site cannot go live by accident.

How to read the "Where" column: `business.ts` = `src/data/business.ts`, `team.ts` =
`src/data/team.ts`, `site.ts` = `src/data/site.ts`, `legal.ts` = `src/data/legal.ts`.
Text keys like `srv.pwr.intro` are in `src/i18n/hr.json`, `de.json` and `en.json` (change all three).

---

## 1. Business details (required)

Copy each value exactly as it appears in the official register entry. If something does not
apply, write `false` where the file says so (never leave a guess).

| # | Information | Example of where to find it | Where to enter it |
|---|---|---|---|
| 1 | Registered legal name (tvrtka / Firma) | Court register (sudreg) or crafts register (obrtni registar) | `business.ts` → `legalName` |
| 2 | Legal form (obrt, j.d.o.o., d.o.o., …) | Same | `business.ts` → `legalForm` |
| 3 | Country of establishment | Same | `business.ts` → `country` (e.g. `'HR'`) |
| 4 | Registered address (street, postal code, city) | Same | `business.ts` → `address` |
| 5 | Register name and registration number (e.g. MBS or MBO) | Same | `business.ts` → `register` |
| 6 | OIB | Tax certificate | `business.ts` → `taxId` |
| 7 | VAT ID, or `false` if not VAT-registered | Tax administration | `business.ts` → `vatId` |
| 8 | Person(s) authorised to represent the business | Register entry | `business.ts` → `representatives` |
| 9 | Share capital (companies only), or `false` | Register entry | `business.ts` → `shareCapital` |
| 10 | Regulated profession / chamber membership, or `false` | Chamber membership (e.g. HKIE), if any | `business.ts` → `profession` |
| 11 | Public contact e-mail | | `business.ts` → `email` |
| 12 | Public phone number | | `business.ts` → `phone` |
| 13 | Website domain | Once bought | `SITE_URL` environment variable when building |

## 2. Providers and decisions (required for the privacy policy)

| # | Decision | Where |
|---|---|---|
| 14 | Hosting provider and server location | `business.ts` → `hosting` |
| 15 | E-mail provider | `business.ts` → `emailProvider` |
| 16 | Data protection officer appointed? (name, or `false`) | `business.ts` → `dpo` |
| 17 | Contact form solution (backend), Phase 3B | `site.ts` → `formEndpoint` |
| 18 | Form privacy handling: consent checkbox or information notice (decided in the legal review) | `site.ts` → `privacyMode` |

## 3. Team profiles (recommended; not legally required)

Only confirmed information. Missing fields are simply left out of the live site.

| # | Information about Darko | Where |
|---|---|---|
| 19 | Last name | `team.ts` → `lastName` |
| 20 | Professional title or degree exactly as held (leave empty if unsure: "Ingenieur" is a protected title in Germany and Austria) | `team.ts` → `title` |
| 21 | Specialization, in HR / DE / EN | `team.ts` → `role` |
| 22 | Short biography, 2–3 sentences, in HR / DE / EN | `team.ts` → `bio` |
| 23 | Areas of expertise, in HR / DE / EN | `team.ts` → `expertise` |
| 24 | Portrait photo (4:5, at least 800 px wide) | file in `public/team/`, path in `team.ts` → `photo` |

## 4. Claims on the website that need a yes / no / correction

Nothing has been changed here without confirmation. Please confirm each item, or say what to change.

| # | Claim as currently shown | Where it appears |
|---|---|---|
| 25 | **Qualifications.** The About page no longer calls you "engineers" until this is confirmed. Do you hold engineering degrees or titles you want shown? | `team.ts` → `title`; texts `ab.who.p1`, `ab.team.*` |
| 26 | **PLC programming.** About lists "PLC programming" as an area of work; Services only shows control cabinets "with Siemens SIMATIC PLC" and "PLC solutions". Do you program PLCs as a service? | `ab.who.i6`, `srv.ind.intro`, `srv.ind.i1`, `svc.plc.d`, blog category `bl.cat.plc` |
| 27 | **Switchboards up to 6300 A.** *Confirmed 19 Nov 2026 for high-power low-voltage switchboards (homepage). Still open: the Services list item "sub-distribution boards up to 6300 A".* Shown on the homepage and Services page; "sub-distribution boards up to 6300 A" is technically unusual (6300 A is typical for main distribution). | `hero.lead`, `srv.pwr.intro`, `srv.pwr.i2`, diagram labels `diag.bus`, `srv.pwr.bus`, descriptions `seo.home.desc`, `meta.desc` |
| 28 | **Siemens Desigo** experience. *Confirmed 19 Nov 2026 (Desigo PXC controllers and other manufacturers).* | `hero.note`, `svc.bms.d`, `srv.bms.i1`, `src/components/TechRail.astro` |
| 29 | **Building management systems** (BMS / GLT). *Confirmed 19 Nov 2026 (Siemens, Honeywell, Loytec); KNX added as a service.* | `srv.bms.i4` |
| 30 | **Smart relay training** covering all four families: Siemens LOGO!, Eaton / Moeller easy, Schneider Zelio Logic, Crouzet Millenium 3 | `tr.rl.intro`, `src/components/ControllerRail.astro`, `src/components/RelaysPanel.astro` |
| 31 | **Company training** (training for teams) | `tr.in.i2`, `tr.wh.5t`, `tr.wh.5d` |
| 32 | **Support during manufacturing and installation** | `ab.how.5d` |
| 33 | **Languages** for enquiries: Croatian, German, English | `business.ts` → `contactLanguages` (set `confirmed: true`), text `ct2.lead` |
| 34 | **Markets**: Germany, Austria, Switzerland, Croatia. Currently labelled "Projects"; if these are target markets rather than places with completed projects, the label and wording should change. | `business.ts` → `markets` (set `confirmed: true`), texts `ct2.lead`, `ab.eu.*` |

## 5. Legal review (required, by a qualified person)

The drafts are in `legal.ts`. In the development preview they show every missing value and every
open question ("Za pravni pregled / Zur rechtlichen Prüfung / For legal review").

1. Have the legal notice and privacy policy reviewed (see the questions in the Phase 3A report).
2. Replace each review note in `legal.ts` with the final wording, or delete it. Write the
   `{{transfers}}` and `{{retention}}` paragraphs. Do this in all three languages.
3. In `business.ts` set `legal.imprintReviewed: true`, `legal.privacyReviewed: true` and
   `legal.version` (date of the reviewed text).

Until step 3, the live pages show only "This page is being prepared" and are hidden from search engines.

## 6. Final check

```
SITE_URL=https://www.your-domain.example npm run build:launch
```

The build only succeeds when sections 1, 2 (items 14–16), 4 (items 33–34) and 5 are complete.
Team profiles and the contact form are reported as warnings.

## About page and service pages (December 2026)
- [ ] Darko's last name (src/data/team.ts) — shown as a placeholder in previews only.
- [ ] Education line: the "V. stupanj stručne spreme" level was left out on purpose (wording reads oddly for a faculty degree); confirm the final wording with Darko.
- [ ] German/Austrian use of the word "Ingenieur": the DE pages say "Elektroplaner" and give the Croatian title "inženjer elektrotehnike" as held. Have this checked before the German launch.
- [ ] Service pages "Typical applications" are generic examples of where such systems are used, not a list of past clients. Adjust if Darko prefers other examples.

## Legal links (December 2026)
- [ ] On request, the footer no longer links to the legal notice (Impressum) and privacy policy. For Germany and Austria an Impressum must be reachable from every page, and the contact form must point to the privacy policy (it still does, in one line under the form). Re-add both links (footer or another place visible on every page) before the real launch.

## Review drafts
- [ ] The sample projects and articles are drafts (`draft: true`). The GitHub staging build shows them (REVIEW_DRAFTS=1); production never does. Set `draft: false` on the ones that are approved, and remove REVIEW_DRAFTS from the workflow at launch.
