/**
 * Sends a visitor to /thank-you once their quote request is in.
 *
 * The OpenAI (ChatGPT) Ads pixel runs on that page only. The privacy page
 * promises that phone numbers are not shared for marketing, and the pixel's
 * automatic matching cannot be switched off, so it must never share a page with
 * a customer's details.
 */

const SENT_KEY = 'rapro_quote_sent'
const CLICK_KEY = 'rapro_oppref'

/** Remembers the ad click id ChatGPT adds to the landing address. */
export function captureAdClick(): void {
  try {
    const id = new URLSearchParams(window.location.search).get('oppref')
    if (id) window.sessionStorage.setItem(CLICK_KEY, id)
  } catch {
    // Storage blocked: the quote still sends, it just is not credited to the ad.
  }
}

/** The ad click id for this visit, if the visitor came from the ChatGPT ad. */
export function getAdClick(): string | null {
  try {
    return window.sessionStorage.getItem(CLICK_KEY)
  } catch {
    return null
  }
}

/** A full page load on purpose: it wipes what the visitor typed from memory. */
export function goToThankYou(): void {
  let query = ''
  try {
    window.sessionStorage.setItem(SENT_KEY, '1')
    const id = window.sessionStorage.getItem(CLICK_KEY)
    if (id) query = `?oppref=${encodeURIComponent(id)}`
  } catch {
    // Same as above.
  }
  window.location.assign(`/thank-you${query}`)
}

/** True once per sent quote, so a refresh or a direct visit is not counted. */
export function takeSentQuote(): boolean {
  try {
    const sent = window.sessionStorage.getItem(SENT_KEY) === '1'
    window.sessionStorage.removeItem(SENT_KEY)
    return sent
  } catch {
    return false
  }
}
