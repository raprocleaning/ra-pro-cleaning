'use client'
import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Leaves its children off /thank-you. That page loads the OpenAI Ads pixel,
 * which can read customer details out of forms, so no form or chat may be on it.
 */
export default function HideOnThankYou({ children }: { children: ReactNode }) {
  return usePathname() === '/thank-you' ? null : <>{children}</>
}
