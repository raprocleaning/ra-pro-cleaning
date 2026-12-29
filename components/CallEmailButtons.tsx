/** Call, text and email buttons that show at every hour, with the phone hours below. */
export default function CallEmailButtons({ className = '' }: { className?: string }) {
  const button =
    'flex items-center justify-center rounded-xl px-3 py-3.5 text-[15px] sm:text-base font-bold transition-colors'

  return (
    <div className={`w-full max-w-md mx-auto lg:mx-0 ${className}`}>
      <div className="flex flex-col gap-3">
        <a href="tel:+17206778799" className={`${button} bg-[#007A6C] text-white hover:bg-[#00665A]`}>
          Call (720) 677-8799
        </a>
        <a href="sms:+17206778799" className={`${button} bg-[#007A6C] text-white hover:bg-[#00665A]`}>
          Text (720) 677-8799
        </a>
        <a
          href="mailto:ra@raprocleaningservices.com,pamela@raprocleaningservices.com"
          className={`${button} bg-white text-[#0F2240] hover:bg-[#E6F5F3]`}
        >
          Email ra@raprocleaningservices.com
        </a>
      </div>
      <p className="mt-2.5 text-center text-sm text-white">Phones open 9 AM to 5 PM, every day</p>
    </div>
  )
}
