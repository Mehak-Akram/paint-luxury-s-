import { Quote } from 'lucide-react'
import StarRating from './StarRating'
import type { Testimonial } from './testimonialsData'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, review, projectType, rating, role, demo } = testimonial

  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-[#102333]/10 bg-white p-7 shadow-lg shadow-[#102333]/5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC928]/40 hover:shadow-2xl hover:shadow-[#102333]/10 sm:p-8">
      <span
        className="pointer-events-none absolute right-6 top-6 text-[#FFC928]/20 transition-transform duration-300 group-hover:scale-110"
        aria-hidden="true"
      >
        <Quote className="h-10 w-10 fill-[#FFC928]/15" strokeWidth={0} />
      </span>

      {demo ? (
        <span className="mb-4 inline-flex w-fit items-center rounded-full border border-[#FFC928]/30 bg-[#FFC928]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#102333]/70">
          Demo
        </span>
      ) : null}

      {typeof rating === 'number' ? <StarRating rating={rating} className="mb-4" /> : null}

      <blockquote className="relative z-10 flex-1 text-sm leading-relaxed text-[#102333] sm:text-base">
        <span className="font-serif text-2xl leading-none text-[#FFC928]" aria-hidden="true">&ldquo;</span>
        {review}
        <span className="font-serif text-2xl leading-none text-[#FFC928]" aria-hidden="true">&rdquo;</span>
      </blockquote>

      <footer className="mt-6 border-t border-[#102333]/10 pt-5">
        <p className="font-serif text-base font-bold tracking-tight text-[#102333]">{name}</p>
        {role ? <p className="text-xs text-gray-500">{role}</p> : null}
        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#FFC928]">{projectType}</p>
      </footer>
    </article>
  )
}
