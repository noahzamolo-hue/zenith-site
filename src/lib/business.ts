/* ─────────────────────────────────────────────────────────────
   BUSINESS DETAILS — one place for the facts Google and clients
   see. Used by the footer and the structured data (schema).
   ───────────────────────────────────────────────────────────── */

export const SITE_URL = 'https://zenithfacilitymanagement.com.au'

export const business = {
  name: 'Zenith Facility Management',
  legalName: 'Zenith Facilities Group Pty Ltd',
  acn: '699 854 227',
  abn: '42 699 854 227',
  // TODO(Noah): swap in the new GHL phone number once it's set up.
  // This is the ONLY place the number lives: the header, footer, contact
  // page, form, phone-screen call bar, privacy page, capability
  // statement, FAQ and Google schema all read it from here.
  // phone: international format for tel: links, e.g. '+618XXXXXXXX'
  // phoneDisplay: how it's written on the page, e.g. '08 XXXX XXXX'
  // Until then it stays on the current mobile so the call buttons work.
  phone: '+61412496758',
  phoneDisplay: '0412 496 758',
  email: 'noah@zenithfacilitymanagement.com.au',
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/adelaide-clinic.jpg`,

  // Google Business Profile for "Zenith Facility Management" (its Maps CID link,
  // which keeps working if the business name changes).
  // TODO(Noah): add the LinkedIn company page. Empty strings are skipped.
  googleBusinessProfileUrl: 'https://maps.google.com/?cid=13352274109965384310',
  linkedInUrl: '',

  // GHL booking calendar for walkthroughs. People who send the form
  // can pick their walkthrough time straight away on the thank-you panel.
  walkthroughBookingUrl:
    'https://api.leadconnectorhq.com/widget/booking/r2uJqyFMKepkHXUb3Bxj',
}

/** Profiles that describe the same business, for schema sameAs. */
export const sameAs = [business.googleBusinessProfileUrl, business.linkedInUrl].filter(Boolean)

/** Stable id so every page's Service schema points at one business. */
export const BUSINESS_ID = `${SITE_URL}/#business`
