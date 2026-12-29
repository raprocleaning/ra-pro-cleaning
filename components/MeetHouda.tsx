import Image from 'next/image'
import { HOUDA_PHOTO } from '@/lib/houdaPhoto'

/** The owner in her own words, so visitors know who is coming to their home. */
export default function MeetHouda() {
  return (
    <section className="py-16 sm:py-20 bg-white" id="meet-houda">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center gap-8 sm:gap-12">
        <Image
          src={HOUDA_PHOTO}
          alt="Houda, owner of R A Pro Cleaning Services"
          width={360}
          height={360}
          className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover border-4 border-[#B2DFDB] shadow-lg flex-shrink-0"
        />
        <div className="text-center sm:text-left">
          <h2 className="text-3xl md:text-4xl font-black text-[#0F2240] tracking-tight mb-4">Meet Houda</h2>
          <p className="text-[#4A6583] text-lg leading-relaxed mb-4">
            &ldquo;Hi, I&apos;m Houda, owner of R A Pro Cleaning Services. We treat every home like our own:
            careful, on time, and detail-focused. Thank you for supporting a local Denver business!&rdquo;
          </p>
          <p className="font-bold text-[#007A6C]">We speak English, French, and Arabic</p>
        </div>
      </div>
    </section>
  )
}
