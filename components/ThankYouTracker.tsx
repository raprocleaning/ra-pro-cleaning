'use client'
import { useEffect } from 'react'
import { takeSentQuote } from '@/lib/thankYou'

const PIXEL_ID = 'BU8imivJmY1sTJCaRjmznP'
const PIXEL_SRC = 'https://bzrcdn.openai.com/sdk/oaiq.min.js'

type Oaiq = ((...args: unknown[]) => void) & { q?: unknown[] }

/** Counts one "Quote Request" in OpenAI Ads. Only for use on /thank-you. */
export default function ThankYouTracker() {
  useEffect(() => {
    if (!takeSentQuote()) return

    const w = window as typeof window & { oaiq?: Oaiq }
    if (!w.oaiq) {
      const queue: Oaiq = (...args) => { queue.q?.push(args) }
      queue.q = []
      w.oaiq = queue
      const script = document.createElement('script')
      script.async = true
      script.src = PIXEL_SRC
      document.head.appendChild(script)
    }
    w.oaiq('init', { pixelId: PIXEL_ID })
    w.oaiq('measure', 'lead_created', { type: 'customer_action' })

    // Links leave with a full page load, so the pixel does not follow the
    // visitor onto a page that has a form.
    const leave = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest('a')
      if (!link || link.origin !== window.location.origin || link.target === '_blank') return
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return
      event.preventDefault()
      event.stopPropagation()
      window.location.assign(link.href)
    }
    document.addEventListener('click', leave, true)
    return () => document.removeEventListener('click', leave, true)
  }, [])

  return null
}
