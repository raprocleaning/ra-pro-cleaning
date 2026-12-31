import { getAdClick } from '@/lib/thankYou'

/**
 * Counts a Call, Text or Email tap in OpenAI Ads, once per kind per visit.
 * Only for visitors who came from the ad; for anyone else nothing is sent.
 */
export function countAdTap(href: string): void {
  const kind = href.startsWith('tel:')
    ? 'call'
    : href.startsWith('sms:')
      ? 'text'
      : href.startsWith('mailto:')
        ? 'email'
        : null
  if (!kind) return

  const oppref = getAdClick()
  if (!oppref) return

  try {
    const seen = `rapro_ad_tap_${kind}`
    if (window.sessionStorage.getItem(seen)) return
    window.sessionStorage.setItem(seen, '1')
  } catch {
    return
  }

  // keepalive lets it finish while the phone or mail app opens.
  fetch('/api/ad-tap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind, oppref, path: window.location.pathname }),
    keepalive: true,
  }).catch(() => {})
}
