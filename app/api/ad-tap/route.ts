import { randomUUID } from 'node:crypto'
import { NextResponse } from 'next/server'

/**
 * Tells OpenAI (ChatGPT) Ads that somebody who clicked the ad then tapped Call,
 * Text or Email.
 *
 * Sent from the server on purpose. The browser pixel reads customer details out
 * of forms, so it stays on /thank-you only. This sends the ad click id, the kind
 * of tap and the page path: never a name, phone number, email or IP address.
 *
 * Does nothing until OPENAI_ADS_API_KEY is set.
 */

const PIXEL_ID = 'BU8imivJmY1sTJCaRjmznP'
const ENDPOINT = `https://bzr.openai.com/v1/events?pid=${PIXEL_ID}`
const SITE = 'https://raprocleaningservices.com'

const EVENT_NAMES = new Map([
  ['call', 'call_tap'],
  ['text', 'text_tap'],
  ['email', 'email_tap'],
])

const done = () => new NextResponse(null, { status: 204 })
const bad = () => new NextResponse(null, { status: 400 })

export async function POST(request: Request) {
  let body: { kind?: unknown; oppref?: unknown; path?: unknown } | null
  try {
    body = await request.json()
  } catch {
    return bad()
  }

  const eventName = typeof body?.kind === 'string' ? EVENT_NAMES.get(body.kind) : undefined
  const oppref = body?.oppref
  if (!eventName || typeof oppref !== 'string' || !oppref || oppref.length > 2048) return bad()

  // Path only: a query string could carry something private.
  const path = typeof body?.path === 'string' && /^\/[\w\-/]{0,200}$/.test(body.path) ? body.path : '/'

  const key = process.env.OPENAI_ADS_API_KEY
  if (!key) return done()

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        events: [
          {
            id: randomUUID(),
            type: 'custom',
            custom_event_name: eventName,
            timestamp_ms: Date.now(),
            action_source: 'web',
            source_url: `${SITE}${path}`,
            oppref,
            data: { type: 'custom' },
          },
        ],
      }),
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) console.error('[ad-tap] OpenAI Ads answered', res.status, (await res.text()).slice(0, 500))
  } catch (error) {
    console.error('[ad-tap] could not reach OpenAI Ads', error)
  }
  return done()
}
