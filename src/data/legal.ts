// ============================================================================
// DRAFT legal texts (legal notice and privacy policy) in HR / DE / EN.
//
// These are working drafts for review, NOT final legal texts.
// - {{token}} values come from src/data/business.ts.
// - { review: '...' } blocks are open questions for the legal review. They are shown
//   in preview builds only. Replace each one with final wording (or delete it) after the review.
// - Until business.legal.*Reviewed is true, production builds publish only an
//   "in preparation" notice instead of these drafts, and the pages stay noindex.
// ============================================================================
import type { Lang } from '../i18n/config';

export type Block =
  | string
  | { list: string[] }
  | { review: string }
  | { text: string; if: 'dpo' | 'notDpo' };

export interface Section { h: string; blocks: Block[] }

/** Labels of the legal notice table, and the order of its rows. */
export const imprintLabels: Record<Lang, Record<string, string>> = {
  hr: {
    provider: 'Pružatelj usluge', legalName: 'Naziv (tvrtka)', legalForm: 'Pravni oblik', address: 'Sjedište', country: 'Država',
    contact: 'Kontakt', email: 'E-pošta', phone: 'Telefon', register: 'Registar', registerNo: 'Broj upisa', taxId: 'OIB',
    vatId: 'PDV identifikacijski broj', representatives: 'Osobe ovlaštene za zastupanje', shareCapital: 'Temeljni kapital',
    profession: 'Regulirana profesija', profTitle: 'Strukovni naziv', chamber: 'Komora', grantedIn: 'Država dodjele',
  },
  de: {
    provider: 'Anbieter', legalName: 'Firma', legalForm: 'Rechtsform', address: 'Sitz', country: 'Land',
    contact: 'Kontakt', email: 'E-Mail', phone: 'Telefon', register: 'Register', registerNo: 'Registernummer', taxId: 'Steuernummer (OIB)',
    vatId: 'Umsatzsteuer-Identifikationsnummer', representatives: 'Vertretungsberechtigt', shareCapital: 'Stammkapital',
    profession: 'Berufsrechtliche Angaben', profTitle: 'Berufsbezeichnung', chamber: 'Kammer', grantedIn: 'Verliehen in',
  },
  en: {
    provider: 'Service provider', legalName: 'Registered name', legalForm: 'Legal form', address: 'Registered address', country: 'Country',
    contact: 'Contact', email: 'E-mail', phone: 'Phone', register: 'Register', registerNo: 'Registration number', taxId: 'Tax number (OIB)',
    vatId: 'VAT identification number', representatives: 'Authorised representative(s)', shareCapital: 'Share capital',
    profession: 'Regulated profession', profTitle: 'Professional title', chamber: 'Chamber', grantedIn: 'Granted in',
  },
};

/** Names of missing values, shown as [placeholder] in previews. */
export const tokenLabels: Record<Lang, Record<string, string>> = {
  hr: { legalName: 'naziv tvrtke', address: 'adresa sjedišta', email: 'e-pošta', phone: 'telefon', dpo: 'službenik za zaštitu podataka',
        hosting: 'pružatelj smještaja', hostingLocation: 'lokacija poslužitelja', emailProvider: 'pružatelj e-pošte',
        transfers: 'prijenos izvan EU/EGP-a', retention: 'rokovi čuvanja', authority: 'nadležno nadzorno tijelo', version: 'datum verzije' },
  de: { legalName: 'Firma', address: 'Anschrift', email: 'E-Mail', phone: 'Telefon', dpo: 'Datenschutzbeauftragter',
        hosting: 'Hosting-Anbieter', hostingLocation: 'Serverstandort', emailProvider: 'E-Mail-Anbieter',
        transfers: 'Übermittlung außerhalb EU/EWR', retention: 'Speicherdauer', authority: 'zuständige Aufsichtsbehörde', version: 'Stand' },
  en: { legalName: 'registered name', address: 'registered address', email: 'e-mail', phone: 'phone', dpo: 'data protection officer',
        hosting: 'hosting provider', hostingLocation: 'server location', emailProvider: 'e-mail provider',
        transfers: 'transfers outside the EU/EEA', retention: 'retention periods', authority: 'competent supervisory authority', version: 'version date' },
};

export const legalUi: Record<Lang, Record<string, string>> = {
  hr: {
    prepTitle: 'Stranica je u pripremi',
    prepImprint: 'Podaci o pružatelju usluge objavit će se prije službenog pokretanja stranice.',
    prepPrivacy: 'Izjava o zaštiti osobnih podataka objavit će se prije službenog pokretanja stranice.',
    draftTitle: 'Nacrt za pregled, vidljiv samo u razvojnoj verziji',
    draftText: 'Ovaj tekst nije pravno provjeren i ne smije se objaviti kao konačan. Polja u uglatim zagradama nedostaju, a označene napomene treba riješiti u pravnom pregledu.',
    reviewLabel: 'Za pravni pregled',
    version: 'Verzija',
  },
  de: {
    prepTitle: 'Diese Seite wird vorbereitet',
    prepImprint: 'Die Anbieterkennzeichnung wird vor dem offiziellen Start der Website veröffentlicht.',
    prepPrivacy: 'Die Datenschutzerklärung wird vor dem offiziellen Start der Website veröffentlicht.',
    draftTitle: 'Entwurf zur Prüfung, nur in der Entwicklungsvorschau sichtbar',
    draftText: 'Dieser Text ist nicht rechtlich geprüft und darf nicht als endgültig veröffentlicht werden. Angaben in eckigen Klammern fehlen noch, markierte Hinweise sind in der rechtlichen Prüfung zu klären.',
    reviewLabel: 'Zur rechtlichen Prüfung',
    version: 'Stand',
  },
  en: {
    prepTitle: 'This page is being prepared',
    prepImprint: 'The provider information will be published before the website officially launches.',
    prepPrivacy: 'The privacy policy will be published before the website officially launches.',
    draftTitle: 'Draft for review, visible in the development preview only',
    draftText: 'This text has not been legally reviewed and must not be published as final. Items in square brackets are missing; marked notes must be resolved in the legal review.',
    reviewLabel: 'For legal review',
    version: 'Version',
  },
};

/** Review notes for the legal notice (preview only). */
export const imprintReview: Record<Lang, Block[]> = {
  hr: [
    { review: 'Koje pravo vrijedi za impresum ovisi o državi sjedišta. Pružatelj sa sjedištem u EU-u u pravilu slijedi propise vlastite države (načelo zemlje podrijetla). Potvrditi koji su podaci obvezni za stvarni pravni oblik (npr. obrt ili d.o.o.) te trebaju li se uz to ispuniti i zahtjevi njemačkog § 5 DDG, austrijskog ECG-a ili švicarskog UWG-a, s obzirom na to da je stranica usmjerena na DE, AT i CH.' },
    { review: 'Potvrditi je li djelatnost regulirana profesija (npr. ovlašteni inženjer, članstvo u strukovnoj komori). Ako jest, navesti strukovni naziv, komoru, državu dodjele i primjenjiva strukovna pravila.' },
    { review: 'Potvrditi na kojim jezicima impresum mora biti dostupan i koja je jezična verzija mjerodavna.' },
  ],
  de: [
    { review: 'Welches Recht für die Anbieterkennzeichnung gilt, hängt vom Sitzstaat ab. Anbieter mit Sitz in der EU folgen grundsätzlich dem Recht ihres Sitzstaates (Herkunftslandprinzip). Zu klären: welche Angaben für die tatsächliche Rechtsform (z. B. obrt oder d.o.o.) Pflicht sind und ob wegen der Ausrichtung auf DE, AT und CH zusätzlich § 5 DDG, das österreichische ECG oder das schweizerische UWG zu beachten sind.' },
    { review: 'Zu klären, ob ein reglementierter Beruf vorliegt (z. B. Kammermitgliedschaft als Ingenieur). Falls ja: Berufsbezeichnung, Kammer, verleihender Staat und berufsrechtliche Regelungen angeben.' },
    { review: 'Zu klären, in welchen Sprachen das Impressum vorliegen muss und welche Sprachfassung maßgeblich ist.' },
  ],
  en: [
    { review: 'Which law governs the legal notice depends on the country of establishment. Providers established in the EU generally follow the law of their own country (country-of-origin principle). To confirm: which details are mandatory for the actual legal form (e.g. obrt or d.o.o.), and whether German § 5 DDG, the Austrian ECG or the Swiss UWG must also be met, since the site targets DE, AT and CH.' },
    { review: 'Confirm whether the work is a regulated profession (e.g. authorised engineer, chamber membership). If so, state the professional title, chamber, country of grant and applicable professional rules.' },
    { review: 'Confirm in which languages the legal notice must be available and which language version prevails.' },
  ],
};

export const privacyText: Record<Lang, Section[]> = {
  hr: [
    { h: 'Voditelj obrade', blocks: [
      'Voditelj obrade osobnih podataka na ovoj internetskoj stranici je {{legalName}}, {{address}}. Za sva pitanja o zaštiti podataka obratite nam se na {{email}} ili {{phone}}.',
      { text: 'Službenik za zaštitu podataka: {{dpo}}.', if: 'dpo' },
      { review: 'Potvrditi je li službenik za zaštitu podataka obvezan ili imenovan.' },
    ] },
    { h: 'Ukratko', blocks: [
      'Ova stranica ne koristi kolačiće, alate za analitiku ni praćenje te ne učitava sadržaje trećih strana kao što su vanjski fontovi, karte ili videozapisi. Fontovi se učitavaju s istog poslužitelja kao i stranica.',
      'Ako vaš preglednik kao željeni jezik navodi njemački, na hrvatskoj početnoj stranici prikazuje se kratka obavijest o njemačkoj verziji. Da se ne bi ponavljala, preglednik lokalno sprema jednu oznaku (sessionStorage) koja se briše zatvaranjem preglednika i nikamo se ne šalje.',
    ] },
    { h: 'Smještaj stranice i zapisi poslužitelja', blocks: [
      'Stranica se nalazi na poslužiteljima pružatelja usluge smještaja {{hosting}} ({{hostingLocation}}). Pri svakom pristupu poslužitelj može tehnički obrađivati podatke kao što su IP adresa, datum i vrijeme pristupa, zatražena stranica i vrsta preglednika.',
      { review: 'S pružateljem smještaja potvrditi opseg zapisa poslužitelja, pravnu osnovu, rok čuvanja i ugovor o obradi podataka (čl. 28. GDPR-a).' },
    ] },
    { h: 'Upit putem obrasca', blocks: [
      'Putem obrasca za upit možete nam poslati ime i prezime, tvrtku, e-adresu, telefon, državu, željenu uslugu, opis projekta i, po želji, privitak. Obavezni su ime i prezime, e-adresa i opis projekta.',
      'Te podatke koristimo za obradu vašeg upita, pripremu procjene ili ponude i daljnju komunikaciju o projektu.',
      { review: 'Odrediti pravnu osnovu, npr. čl. 6. st. 1. t. (b) GDPR-a (mjere prije sklapanja ugovora), t. (f) (legitimni interes) ili t. (a) (privola). O tome ovisi treba li u obrascu ostati obvezni potvrdni okvir za privolu.' },
      { review: 'Obrazac još nije povezan i ne šalje podatke. Kad se odabere tehničko rješenje, dopuniti kako se upit prenosi i gdje se pohranjuje.' },
    ] },
    { h: 'Privitci', blocks: [
      'Uz upit možete priložiti jednu datoteku (PDF, DWG ili ZIP, najviše {{maxMB}} MB). Privitke koristimo isključivo za procjenu vašeg projekta. Privitci se ne objavljuju i nisu javno dostupni.',
      { review: 'Kad se odabere tehničko rješenje, potvrditi gdje se privitci pohranjuju, tko im ima pristup i kada se brišu.' },
    ] },
    { h: 'Komunikacija e-poštom', blocks: [
      'Ako nam pišete e-poštom, obrađujemo vašu e-adresu i sadržaj poruke kako bismo vam odgovorili. Za e-poštu koristimo usluge pružatelja {{emailProvider}}.',
      { review: 'Potvrditi pravnu osnovu, lokaciju obrade i ugovor o obradi podataka s pružateljem e-pošte.' },
    ] },
    { h: 'Primatelji podataka', blocks: [
      'Vaše podatke ne prodajemo i ne prosljeđujemo trećima u marketinške svrhe. Pristup im imaju samo pružatelji usluga koji za nas obrađuju podatke (smještaj stranice, e-pošta), na temelju ugovora o obradi podataka.',
      { review: 'Potvrditi da je popis primatelja potpun i da su ugovori o obradi podataka sklopljeni.' },
    ] },
    { h: 'Prijenos u treće zemlje', blocks: [
      '{{transfers}}',
      { review: 'Ovisno o odabranim pružateljima, podaci se mogu obrađivati izvan EU-a/EGP-a. Ako je tako, navesti državu i zaštitni mehanizam (npr. odluka o primjerenosti ili standardne ugovorne klauzule); ako nije, to navesti.' },
    ] },
    { h: 'Rok čuvanja', blocks: [
      '{{retention}}',
      { review: 'Odrediti rokove čuvanja, npr. za upite koji ne dovedu do suradnje te za podatke koje treba čuvati zbog zakonskih obveza ako se sklopi ugovor.' },
    ] },
    { h: 'Vaša prava', blocks: [
      'U skladu s Općom uredbom o zaštiti podataka (GDPR) imate pravo na:',
      { list: ['pristup svojim podacima (čl. 15.)', 'ispravak netočnih podataka (čl. 16.)', 'brisanje (čl. 17.)', 'ograničenje obrade (čl. 18.)', 'prenosivost podataka (čl. 20.)', 'prigovor na obradu (čl. 21.)'] },
      'Ako se obrada temelji na privoli, možete je u bilo kojem trenutku povući, bez utjecaja na zakonitost obrade prije povlačenja. Za ostvarivanje prava obratite nam se na {{email}}.',
      'Imate pravo podnijeti pritužbu nadzornom tijelu, osobito u državi članici svojeg uobičajenog boravišta, mjesta rada ili mjesta navodne povrede. Za nas je nadležno: {{authority}}.',
    ] },
    { h: 'Sigurnost', blocks: [
      'Podaci se između vašeg preglednika i stranice prenose šifriranom vezom (HTTPS). Privitci i upiti nisu javno dostupni, a pristup im imaju samo osobe koje obrađuju vaš upit.',
      { review: 'Potvrditi kad se odaberu smještaj i rješenje za obrazac.' },
    ] },
    { h: 'Izmjene', blocks: [
      'Ovu izjavu ažuriramo kad se promijeni način obrade podataka ili propisi. Verzija: {{version}}.',
      { review: 'Za klijente iz Švicarske provjeriti zahtjeve švicarskog Zakona o zaštiti podataka (revFADP).' },
    ] },
  ],
  de: [
    { h: 'Verantwortlicher', blocks: [
      'Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist {{legalName}}, {{address}}. Bei Fragen zum Datenschutz erreichen Sie uns unter {{email}} oder {{phone}}.',
      { text: 'Datenschutzbeauftragter: {{dpo}}.', if: 'dpo' },
      { review: 'Zu klären, ob ein Datenschutzbeauftragter benannt werden muss oder benannt ist.' },
    ] },
    { h: 'Auf einen Blick', blocks: [
      'Diese Website verwendet keine Cookies, keine Analyse- oder Tracking-Werkzeuge und lädt keine Inhalte Dritter wie externe Schriften, Karten oder Videos. Die Schriften werden vom selben Server geladen wie die Website.',
      'Nennt Ihr Browser Deutsch als bevorzugte Sprache, erscheint auf der kroatischen Startseite ein kurzer Hinweis auf die deutsche Version. Damit er sich nicht wiederholt, speichert Ihr Browser lokal einen Vermerk (sessionStorage), der beim Schließen des Browsers gelöscht und nirgendwohin übertragen wird.',
    ] },
    { h: 'Hosting und Server-Logfiles', blocks: [
      'Die Website wird bei {{hosting}} ({{hostingLocation}}) gehostet. Bei jedem Aufruf kann der Server technisch Daten wie IP-Adresse, Datum und Uhrzeit des Zugriffs, die aufgerufene Seite und den Browsertyp verarbeiten.',
      { review: 'Mit dem Hosting-Anbieter klären: Umfang der Logfiles, Rechtsgrundlage, Speicherdauer und Auftragsverarbeitungsvertrag (Art. 28 DSGVO).' },
    ] },
    { h: 'Anfrage über das Formular', blocks: [
      'Über das Anfrageformular können Sie uns Name, Firma, E-Mail-Adresse, Telefonnummer, Land, gewünschte Leistung, Projektbeschreibung und optional einen Anhang senden. Pflichtangaben sind Name, E-Mail-Adresse und Projektbeschreibung.',
      'Wir verwenden diese Daten, um Ihre Anfrage zu bearbeiten, eine Einschätzung oder ein Angebot zu erstellen und mit Ihnen über das Projekt zu kommunizieren.',
      { review: 'Rechtsgrundlage festlegen, z. B. Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen), lit. f (berechtigtes Interesse) oder lit. a (Einwilligung). Davon hängt ab, ob die Pflicht-Checkbox zur Einwilligung im Formular bleiben soll.' },
      { review: 'Das Formular ist noch nicht angebunden und sendet keine Daten. Nach Wahl der technischen Lösung ergänzen, wie Anfragen übertragen und wo sie gespeichert werden.' },
    ] },
    { h: 'Anhänge', blocks: [
      'Sie können einer Anfrage eine Datei beifügen (PDF, DWG oder ZIP, höchstens {{maxMB}} MB). Anhänge verwenden wir ausschließlich zur Beurteilung Ihres Projekts. Anhänge werden nicht veröffentlicht und sind nicht öffentlich zugänglich.',
      { review: 'Nach Wahl der technischen Lösung bestätigen, wo Anhänge gespeichert werden, wer darauf Zugriff hat und wann sie gelöscht werden.' },
    ] },
    { h: 'Kommunikation per E-Mail', blocks: [
      'Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre E-Mail-Adresse und den Inhalt der Nachricht, um Ihnen zu antworten. Für E-Mail nutzen wir die Dienste von {{emailProvider}}.',
      { review: 'Rechtsgrundlage, Ort der Verarbeitung und Auftragsverarbeitungsvertrag mit dem E-Mail-Anbieter bestätigen.' },
    ] },
    { h: 'Empfänger', blocks: [
      'Wir verkaufen Ihre Daten nicht und geben sie nicht zu Werbezwecken an Dritte weiter. Zugriff haben nur Dienstleister, die Daten in unserem Auftrag verarbeiten (Hosting, E-Mail), auf Grundlage eines Auftragsverarbeitungsvertrags.',
      { review: 'Bestätigen, dass die Liste der Empfänger vollständig ist und die Auftragsverarbeitungsverträge geschlossen sind.' },
    ] },
    { h: 'Übermittlung in Drittländer', blocks: [
      '{{transfers}}',
      { review: 'Je nach gewählten Anbietern können Daten außerhalb der EU/des EWR verarbeitet werden. Falls ja: Land und Garantie angeben (z. B. Angemessenheitsbeschluss oder Standardvertragsklauseln); falls nein: dies angeben.' },
    ] },
    { h: 'Speicherdauer', blocks: [
      '{{retention}}',
      { review: 'Speicherfristen festlegen, z. B. für Anfragen ohne Auftrag und für Daten, die bei Vertragsschluss aufgrund gesetzlicher Pflichten aufzubewahren sind.' },
    ] },
    { h: 'Ihre Rechte', blocks: [
      'Nach der Datenschutz-Grundverordnung (DSGVO) haben Sie das Recht auf:',
      { list: ['Auskunft über Ihre Daten (Art. 15)', 'Berichtigung unrichtiger Daten (Art. 16)', 'Löschung (Art. 17)', 'Einschränkung der Verarbeitung (Art. 18)', 'Datenübertragbarkeit (Art. 20)', 'Widerspruch gegen die Verarbeitung (Art. 21)'] },
      'Beruht eine Verarbeitung auf Ihrer Einwilligung, können Sie diese jederzeit widerrufen; die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung bleibt unberührt. Zur Ausübung Ihrer Rechte schreiben Sie uns an {{email}}.',
      'Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren, insbesondere in dem Mitgliedstaat Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen Verstoßes. Für uns zuständig ist: {{authority}}.',
    ] },
    { h: 'Sicherheit', blocks: [
      'Daten werden zwischen Ihrem Browser und der Website verschlüsselt übertragen (HTTPS). Anhänge und Anfragen sind nicht öffentlich zugänglich; Zugriff haben nur die Personen, die Ihre Anfrage bearbeiten.',
      { review: 'Nach Wahl von Hosting und Formularlösung bestätigen.' },
    ] },
    { h: 'Änderungen', blocks: [
      'Wir passen diese Erklärung an, wenn sich die Datenverarbeitung oder die Rechtslage ändert. Stand: {{version}}.',
      { review: 'Für Kunden in der Schweiz die Anforderungen des revidierten Datenschutzgesetzes (revDSG) prüfen.' },
    ] },
  ],
  en: [
    { h: 'Controller', blocks: [
      'The controller responsible for processing personal data on this website is {{legalName}}, {{address}}. For any data protection question, contact us at {{email}} or {{phone}}.',
      { text: 'Data protection officer: {{dpo}}.', if: 'dpo' },
      { review: 'Confirm whether a data protection officer is required or appointed.' },
    ] },
    { h: 'In brief', blocks: [
      'This website uses no cookies, no analytics or tracking tools, and loads no third-party content such as external fonts, maps or videos. Fonts are loaded from the same server as the website.',
      'If your browser lists German as its preferred language, the Croatian homepage shows a short note about the German version. So that it does not repeat, your browser stores one marker locally (sessionStorage), which is deleted when the browser is closed and is never transmitted.',
    ] },
    { h: 'Hosting and server logs', blocks: [
      'The website is hosted by {{hosting}} ({{hostingLocation}}). On each visit the server may technically process data such as the IP address, date and time of access, the page requested and the browser type.',
      { review: 'Confirm with the hosting provider: scope of server logs, legal basis, retention period and data processing agreement (Art. 28 GDPR).' },
    ] },
    { h: 'Enquiries via the form', blocks: [
      'Through the enquiry form you can send us your name, company, e-mail address, phone number, country, the service you need, a project description and, optionally, an attachment. Name, e-mail address and project description are required.',
      'We use this data to handle your enquiry, prepare an assessment or quotation and communicate with you about the project.',
      { review: 'Determine the legal basis, e.g. Art. 6(1)(b) GDPR (pre-contractual steps), (f) (legitimate interests) or (a) (consent). This decides whether the required consent checkbox should stay in the form.' },
      { review: 'The form is not connected yet and sends no data. Once the technical solution is chosen, add how enquiries are transmitted and where they are stored.' },
    ] },
    { h: 'Attachments', blocks: [
      'You can attach one file to an enquiry (PDF, DWG or ZIP, up to {{maxMB}} MB). We use attachments solely to assess your project. Attachments are not published and are not publicly accessible.',
      { review: 'Once the technical solution is chosen, confirm where attachments are stored, who can access them and when they are deleted.' },
    ] },
    { h: 'E-mail communication', blocks: [
      'If you e-mail us, we process your e-mail address and the content of your message in order to reply. Our e-mail is provided by {{emailProvider}}.',
      { review: 'Confirm the legal basis, processing location and data processing agreement with the e-mail provider.' },
    ] },
    { h: 'Recipients', blocks: [
      'We do not sell your data or pass it on to third parties for marketing. Only service providers that process data on our behalf (hosting, e-mail) have access, under a data processing agreement.',
      { review: 'Confirm that the list of recipients is complete and the data processing agreements are in place.' },
    ] },
    { h: 'Transfers to third countries', blocks: [
      '{{transfers}}',
      { review: 'Depending on the providers chosen, data may be processed outside the EU/EEA. If so, state the country and safeguard (e.g. adequacy decision or standard contractual clauses); if not, say so.' },
    ] },
    { h: 'Retention', blocks: [
      '{{retention}}',
      { review: 'Define retention periods, e.g. for enquiries that do not lead to a contract, and for data that must be kept under statutory obligations once a contract is concluded.' },
    ] },
    { h: 'Your rights', blocks: [
      'Under the General Data Protection Regulation (GDPR) you have the right to:',
      { list: ['access your data (Art. 15)', 'rectification of inaccurate data (Art. 16)', 'erasure (Art. 17)', 'restriction of processing (Art. 18)', 'data portability (Art. 20)', 'object to processing (Art. 21)'] },
      'Where processing is based on consent, you can withdraw it at any time without affecting the lawfulness of processing before the withdrawal. To exercise your rights, write to {{email}}.',
      'You have the right to lodge a complaint with a supervisory authority, in particular in the member state of your habitual residence, place of work or place of the alleged infringement. The authority competent for us is: {{authority}}.',
    ] },
    { h: 'Security', blocks: [
      'Data between your browser and the website is transmitted over an encrypted connection (HTTPS). Attachments and enquiries are not publicly accessible; only the people handling your enquiry have access.',
      { review: 'Confirm once the hosting and form solution are chosen.' },
    ] },
    { h: 'Changes', blocks: [
      'We update this policy when the processing or the law changes. Version: {{version}}.',
      { review: 'For clients in Switzerland, check the requirements of the revised Swiss Federal Act on Data Protection (revFADP).' },
    ] },
  ],
};

/** Open review notes and unwritten parts ({{transfers}}, {{retention}}); must be 0 before launch. */
export const openReviewNotes = () =>
  [...Object.values(privacyText).flatMap((s) => s.flatMap((x) => x.blocks)), ...Object.values(imprintReview).flat()]
    .filter((b) => (typeof b === 'object' && 'review' in b) || (typeof b === 'string' && /\{\{(transfers|retention)\}\}/.test(b))).length;
