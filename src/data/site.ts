// Site settings that are not business details. Company and contact data live in business.ts.
export const site = {
  relaySiteUrl: '',                  // TODO address of the smart relay website; empty = link to the Training page

  // Contact form. Leave formEndpoint empty until a backend is chosen: the form then
  // validates but tells the visitor honestly that nothing was sent.
  formEndpoint: '',
  maxUploadMB: 10,
  uploadTypes: ['pdf', 'dwg', 'zip'],

  /**
   * How the form handles privacy (decide together with the legal review):
   * 'consent' = required checkbox "I consent to the processing ..." (current behaviour)
   * 'notice'  = no checkbox, a sentence linking to the privacy policy. Usual when the
   *             legal basis for answering enquiries is not consent (e.g. pre-contractual steps).
   */
  privacyMode: 'consent' as 'consent' | 'notice',
};
