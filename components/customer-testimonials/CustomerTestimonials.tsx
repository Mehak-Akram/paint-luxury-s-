import { Star } from 'lucide-react'
import RevealOnScroll from '../RevealOnScroll'
import TestimonialCarousel from './TestimonialCarousel'
import { testimonials } from './testimonialsData'

interface CustomerTestimonialsProps {
  heading?: string
  subtitle?: string
}

export default function CustomerTestimonials({
  heading = 'What Our Customers Say',
  subtitle = 'Trusted by homeowners and businesses who value flawless results, clear communication and professional craftsmanship.',
}: CustomerTestimonialsProps) {
  return (
    <section id="customer-testimonials" className="relative w-full bg-white py-20 text-[#102333] sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#102333]/10 bg-[#FFC928]/10 px-4 py-1.5 text-xs font-medium text-[#102333]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-[#FFC928] text-[#FFC928]" strokeWidth={0} />)}
          </span>
          <h2 className="mt-5 font-serif text-3xl font-black leading-[1.1] tracking-tight text-[#102333] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">{subtitle}</p>
          <p className="mt-3 text-xs font-medium uppercase tracking-wide text-gray-400">Demo content — replace with verified customer reviews and real ratings</p>
        </RevealOnScroll>

        <div className="mt-12">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  )
}
