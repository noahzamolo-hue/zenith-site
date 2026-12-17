/* ─────────────────────────────────────────────────────────────
   WEBSITE ENQUIRIES → GHL (server side)

   The walkthrough form posts here instead of straight to GHL from the
   visitor's browser, so:
   - a failed send is reported back and the form shows an error with
     the phone number, instead of a "thanks" that loses the lead;
   - spam is filtered before it reaches GHL;
   - the GHL webhook link stays off the public page.

   SETUP (Vercel → Project → Settings → Environment Variables):
     GHL_INBOUND_WEBHOOK_URL = the inbound webhook of a GHL workflow
       built for WEBSITE leads (separate from cold email replies).
   Until it is set, enquiries go to the webhook the form used before,
   so nothing stops working.
   ───────────────────────────────────────────────────────────── */

import { RESIDENTIAL } from '@/lib/residential'

const LEGACY_WEBHOOK =
  'https://services.leadconnectorhq.com/hooks/SLfn8Ix92WDxEmw7dvCR/webhook-trigger/522f2d40-524b-41f0-9f84-40509f83cc58'

const MIN_FILL_MS = 3000 // a person takes longer than this to fill the form
const MAX_FIELD = 2000

type Body = Record<string, unknown>

function str(v: unknown, max = 200): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

async function postToGHL(url: string, payload: object): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(8000),
      })
      if (res.ok) return true
      console.error('[enquiry] GHL webhook returned', res.status)
    } catch (err) {
      console.error('[enquiry] GHL webhook failed', err)
    }
  }
  return false
}

const ATTRIBUTION_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'referrer',
  'landing_page',
] as const

function attribution(v: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  if (!v || typeof v !== 'object') return out
  const src = v as Record<string, unknown>
  for (const k of ATTRIBUTION_KEYS) {
    const val = str(src[k], 500)
    if (val) out[k] = val
  }
  return out
}

// GHL stores the Google Ads click id under click_id_gclid. Send it under
// both keys so the older gclid mapping keeps working too.
function withClickId(a: Record<string, string>): Record<string, string> {
  return a.gclid ? { ...a, click_id_gclid: a.gclid } : a
}

export async function POST(request: Request) {
  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return Response.json({ ok: false, error: 'bad_request' }, { status: 400 })
  }

  // Spam checks. Bots get a normal-looking success so they don't retry,
  // but nothing is sent to GHL.
  const honeypot = str(body.company_website)
  const startedAt = Number(body.started_at) || 0
  const tooFast = startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS
  if (honeypot || tooFast) {
    return Response.json({ ok: true })
  }

  const name = str(body.name)
  const email = str(body.email)
  const phone = str(body.phone, 40)
  const practice = str(body.practice)
  if (!name || !practice || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: 'missing_fields' }, { status: 400 })
  }
  if (str(body.siteType, 60) === RESIDENTIAL) {
    // We don't clean homes; the form already blocks this, so keep it out of GHL too
    return Response.json({ ok: false, error: 'residential' }, { status: 422 })
  }
  const message = str(body.message, MAX_FIELD)
  if (/(https?:\/\/[^\s]+[\s\S]*){3,}/i.test(message)) {
    // three or more links in the message: almost always spam
    return Response.json({ ok: true })
  }

  const nameParts = name.split(/\s+/)
  const payload = {
    // Same field names as before, so the current GHL workflow keeps working
    timestamp: new Date().toISOString(),
    event_type: 'website_enquiry',
    lead_email: email,
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' '),
    companyName: practice,
    phone,
    message,

    // Lets GHL tell web leads apart from cold email replies
    lead_type: 'website_inbound',
    tags: ['website-inbound', 'walkthrough-request'],
    // GHL dropdown fields: values must match GHL exactly
    lead_direction: 'Inbound',
    lead_channel: 'Website form',

    // Qualifying answers (map these to GHL custom fields)
    site_type: str(body.siteType, 60),
    suburb: str(body.suburb, 80),
    cleaning_frequency: str(body.frequency, 60),
    site_size: str(body.size, 60),
    preferred_start: str(body.preferredStart, 60),
    preferred_walkthrough_time: str(body.preferredTime, 60),
    form_source: str(body.source, 120),
    page_url: str(body.page_url, 500),

    // Where the visitor first came from (map these to GHL contact fields)
    ...withClickId(attribution(body.attribution)),
  }

  const url = process.env.GHL_INBOUND_WEBHOOK_URL || LEGACY_WEBHOOK
  const sent = await postToGHL(url, payload)
  if (!sent) {
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
