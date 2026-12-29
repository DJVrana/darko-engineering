// Site settings that are not business details. Company and contact data live in business.ts.
export const site = {
  relaySiteUrl: '',                  // TODO address of the smart relay website; empty = link to the Training page

  // Contact form, sent through Web3Forms to the e-mail the access key was created for
  // (darko.projektiranje@gmail.com). The access key is public by design. Leave formEndpoint
  // empty to switch sending off: the form then validates but says honestly that nothing was sent.
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: '8dcb5ba0-23d2-4fee-b958-beadab7725f4',
  formSubject: 'Novi upit za projekt – web stranica Darko Engineering',
  formFromName: 'Darko Engineering – web obrazac',
  // File uploads need a paid Web3Forms plan. false = step 3 asks for documents by e-mail instead.
  formUploads: false,
  maxUploadMB: 10,
  uploadTypes: ['pdf', 'dwg', 'zip'],

  /**
   * How the form handles privacy (decide together with the legal review):
   * 'consent' = required checkbox "I consent to the processing ..." (current behaviour)
   * 'notice'  = no checkbox, a sentence linking to the privacy policy. Usual when the
   *             legal basis for answering enquiries is not consent (e.g. pre-contractual steps).
   */
  privacyMode: 'notice' as 'consent' | 'notice',
};
