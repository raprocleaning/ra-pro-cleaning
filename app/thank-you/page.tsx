import type { Metadata } from 'next'
import ThankYouTracker from '@/components/ThankYouTracker'

export const metadata: Metadata = {
  title: 'Thank You | R A Pro Cleaning Services Denver',
  robots: { index: false, follow: false },
}

/** Opens after a quote request is sent. Never show customer details here. */
export default function ThankYouPage() {
  return (
    <main className="pt-20">
      <ThankYouTracker />
      <section className="bg-[#0F2240] py-24 sm:py-32 px-6 min-h-[70vh] flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 text-center max-w-xl w-full">
          <div className="w-16 h-16 rounded-xl bg-[#00A896] flex items-center justify-center mx-auto mb-5">
            <svg className="w-9 h-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-black text-[#007A6C] mb-3">Thank You!</h1>
          <p className="text-[#4A6583]">
            We got your request. We&apos;ll call or text you shortly with your price and to confirm your date.
          </p>
          <p className="text-[#4A6583] text-sm mt-4">
            Need us sooner? Call{' '}
            <a href="tel:+17206778799" className="font-semibold text-[#00A896] hover:underline">
              (720) 677-8799
            </a>{' '}
            or email{' '}
            <a href="mailto:ra@raprocleaningservices.com,pamela@raprocleaningservices.com" className="font-semibold text-[#00A896] hover:underline break-words">
              ra@raprocleaningservices.com
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
