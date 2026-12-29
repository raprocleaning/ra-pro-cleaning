'use client'
import { useState } from 'react'

// Word for word from Google. Shorten only by cutting, and mark a cut with "…".
const reviews = [
  {
    name: 'Kendra Forman',
    initials: 'KF',
    rating: 5,
    text: "I can't say enough good things about this cleaning company! She does an absolutely amazing job every time and has incredible attention to detail. No corner is overlooked, and she consistently leaves our home looking spotless. …",
  },
  {
    name: 'Alli Ahern',
    initials: 'AA',
    rating: 5,
    text: "We have had a few different people clean our home in the past but Houda is by far the best. Every cleaning leaves our house spotless and looks as if it has been deep cleaned. She is very reasonably priced and always on time. We look forward to our regular cleanings!",
  },
  {
    name: 'Ilisabeth Culkin',
    initials: 'IC',
    rating: 5,
    text: "Houda and Demonica did an amazing job on the apartment, it was absolutely spotless and felt so much better! I honestly can't thank them enough for the hard work they put in to make my new home clean. Definitely will recommend them to others!",
  },
  {
    name: 'Kelli Ramona',
    initials: 'KR',
    rating: 5,
    text: "Houda and her team did an AMAZING job deep cleaning our family home. We have 3 boys and needless to say, our house need help! Houda and her crew cleaned every nook and cranny. They were professional, friendly, positive and an absolute pleasure to work with!!! …",
  },
  {
    name: 'Jayna Butler',
    initials: 'JB',
    rating: 5,
    text: "I cannot speak highly enough about Houda! To say that she is fantastic and trustworthy would be an understatement - she is reliable, friendly, punctual, detail oriented, and all around awesome. I always know my home is in good hands with her. …",
  },
  {
    name: 'Regan Dean',
    initials: 'RD',
    rating: 5,
    text: "Highly recommend RA Pros! After maintenance work in our home, they were able to come in quickly and leave everything spotless and ready for future renters. Fast response time, friendly team, easy scheduling, and truly top-quality work.",
  },
  {
    name: 'Jennifer Winterfeld',
    initials: 'JW',
    rating: 5,
    text: "Houda and her team are reliable, easy to schedule and leave my house sparkling. I've used Houda for several years and I'm always satisfied.",
  },
  {
    name: 'Helen England',
    initials: 'HE',
    rating: 5,
    text: "They did such an amazing job!!!! Moved into a 3 bed 1 bath home and had them come day after move in for a deep clean. The attention to detail and getting every spot you could think of happened with this team!! Could not recommend them enough!",
  },
  {
    name: 'Angela Csargo',
    initials: 'AC',
    rating: 5,
    text: "Houda- is the best cleaning lady ever had. She is detailed - precise- and high level of integrity. …",
  },
  {
    name: 'Aditi Misra',
    initials: 'AM',
    rating: 5,
    text: "Houda and her team is just awesome. She has cleaned for me for the last almost 3 years and it's perfect everytime!",
  },
  {
    name: 'Jeannie Smitheram',
    initials: 'JS',
    rating: 5,
    text: "… She and her staff were very professional and got the entire house cleaned. She even cleaned the windows and all the baseboards and the window tracks. When they were done cleaning house was sparkling!!! …",
  },
  {
    name: 'Charlotte Crouch',
    initials: 'CC',
    rating: 5,
    text: "Huda and her employees are efficient and so detail oriented and the pricing is fair. My house is always sparkling when they leave! Additionally they clean our office space and our space has never looked better.",
  },
  {
    name: 'Michael Stumpp',
    initials: 'MS',
    rating: 5,
    text: "Houda and her team did an amazing job with my move out cleaning. If I wasn't moving I would use them on a regular bases.",
  },
  {
    name: 'Josh Hamilton',
    initials: 'JH',
    rating: 5,
    text: "We have been working with Houda for over a year now. She does an exceptional job going above and beyond! Thank you Houda for all you do!",
  },
  {
    name: 'Melanie Wheeler',
    initials: 'MW',
    rating: 5,
    text: "My new purchase was horrific with junk, dirt, grime, and trash. Professional and detailed. An overall great experience . Highly recommend.",
  },
  {
    name: 'Mack Limon',
    initials: 'ML',
    rating: 5,
    text: "She's professional, she's affordable, she's reliable. I had a woman and a young male and they did so good I'd definitely recommend",
  },
  {
    name: 'Leah Stallone',
    initials: 'LS',
    rating: 5,
    text: "They left my house clean as can be. Very happy and will be a repeat client. Thank you!",
  },
]

const Reviews = () => {
  const [hovered, setHovered] = useState(false)
  // Set by the Pause button, so keyboard and screen-reader visitors can stop
  // the motion too, not only people with a mouse or a finger.
  const [stopped, setStopped] = useState(false)
  const paused = hovered || stopped

  return (
    <section className="py-24 bg-[#F0FAFA]" id="reviews">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#00A896] text-xs font-semibold tracking-[0.35em] uppercase mb-4">
            Client Reviews
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-[#0F2240] tracking-tight mb-6">
            What Denver Metro Says
          </h2>
          <div className="flex flex-col items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-7 h-7 text-[#00A896]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-[#4A6583] text-base">
              <span className="font-bold text-[#0F2240]">4.9★</span> from 51 Verified Google Reviews
            </p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {['Licensed & Insured', 'Professional Team', '4.9★ on Google', '24-Hour Re-Clean Guarantee', 'Denver Metro Local'].map((b) => (
            <span key={b} className="inline-flex items-center gap-2 bg-white border border-[#B2DFDB] px-4 py-2 text-xs font-semibold text-[#0F2240] tracking-wide shadow-sm">
              <svg className="w-3.5 h-3.5 text-[#00A896]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {b}
            </span>
          ))}
        </div>

        {/* Every review rolls past on its own, phone and desktop alike. The
            list is drawn twice so the loop has no gap; the second copy is
            hidden from screen readers. Hovering, touching or the Pause button
            stops it. */}
        <div
          className="reviews-viewport -mx-6 lg:-mx-8"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onTouchStart={() => setHovered(true)}
          onTouchEnd={() => setHovered(false)}
        >
          <div
            className={`reviews-marquee${paused ? ' is-paused' : ''}`}
            style={{ animationDuration: `${reviews.length * 9}s` }}
          >
            {[0, 1].map((copy) =>
              reviews.map((review) => (
                <div key={`${copy}-${review.name}`} className="pr-5 md:pr-6" aria-hidden={copy === 1 || undefined}>
                  <figure className="w-[290px] md:w-[380px] h-full bg-white p-6 md:p-8 border border-[#B2DFDB] shadow-sm flex flex-col">
                    <div className="flex gap-0.5 mb-4 md:mb-5" aria-label={`${review.rating} out of 5 stars`}>
                      {[...Array(review.rating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-[#00A896]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <blockquote className="text-[#0F2240] leading-relaxed text-sm mb-6 italic flex-1">
                      &ldquo;{review.text}&rdquo;
                    </blockquote>
                    <figcaption className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#00A896] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {review.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[#0F2240]">{review.name}</p>
                        <p className="text-xs text-[#4A6583]">Verified Google Review</p>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <button
            type="button"
            onClick={() => setStopped((v) => !v)}
            aria-pressed={stopped}
            className="reviews-toggle inline-flex items-center gap-2 text-xs font-semibold text-[#0F2240] border border-[#B2DFDB] bg-white px-4 py-2 hover:border-[#00A896] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00A896]"
          >
            {stopped ? (
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6 4l10 6-10 6V4z" /></svg>
            ) : (
              <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M5 4h3v12H5zM12 4h3v12h-3z" /></svg>
            )}
            {stopped ? 'Play reviews' : 'Pause reviews'}
          </button>
        </div>

        {/* CTA */}
          <div className="text-center mt-12">
            <a
              href="https://www.google.com/maps?cid=14924979722088807305"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mb-6 text-sm font-semibold text-[#007A6C] underline hover:text-[#0F2240]"
            >
              See all our reviews on Google
            </a>
            <p className="text-[#4A6583] text-sm mb-4">Join satisfied homeowners across Denver and Aurora</p>
            <a
              href="/quote"
              className="btn-book-now inline-flex items-center gap-2 bg-[#00A896] text-white font-bold px-10 py-4 shadow-md"
            >
              Get a Free Quote
            </a>
          </div>
      </div>
    </section>
  )
}

export default Reviews
