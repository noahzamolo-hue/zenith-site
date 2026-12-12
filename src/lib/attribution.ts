/* First-touch source tracking. Stores where the visitor came from on
   their first page view (UTM tags, Google Ads click id, referrer,
   landing page), so the enquiry form can pass it to GHL. Session only:
   nothing is kept after the browser tab closes. */

const KEY = 'zenith_attribution'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const

export type Attribution = Partial<Record<(typeof PARAMS)[number] | 'referrer' | 'landing_page', string>>

export function captureAttribution() {
  if (typeof window === 'undefined') return
  try {
    if (sessionStorage.getItem(KEY)) return
    const url = new URL(window.location.href)
    const data: Attribution = {}
    for (const p of PARAMS) {
      const v = url.searchParams.get(p)
      if (v) data[p] = v.slice(0, 200)
    }
    if (document.referrer && !document.referrer.startsWith(window.location.origin)) {
      data.referrer = document.referrer.slice(0, 500)
    }
    data.landing_page = (url.pathname + url.search).slice(0, 500)
    sessionStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    // storage blocked: tracking is optional
  }
}

export function readAttribution(): Attribution {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || '{}') as Attribution
  } catch {
    return {}
  }
}
