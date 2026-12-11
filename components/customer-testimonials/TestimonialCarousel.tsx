'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import TestimonialCard from './TestimonialCard'
import type { Testimonial } from './testimonialsData'

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [perView, setPerView] = useState(3)
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const m3 = window.matchMedia('(min-width: 1024px)')
    const m2 = window.matchMedia('(min-width: 640px)')
    const update = () => setPerView(m3.matches ? 3 : m2.matches ? 2 : 1)
    update()
    m3.addEventListener('change', update)
    m2.addEventListener('change', update)
    return () => { m3.removeEventListener('change', update); m2.removeEventListener('change', update) }
  }, [])

  const maxIndex = Math.max(0, testimonials.length - perView)
  const pages = maxIndex + 1

  useEffect(() => { setIndex(i => Math.min(i, maxIndex)) }, [maxIndex])

  const goTo = useCallback((i: number) => setIndex(((i % pages) + pages) % pages), [pages])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])
  const next = useCallback(() => goTo(index + 1), [goTo, index])

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
    else if (e.key === 'ArrowRight') { e.preventDefault(); next() }
  }, [prev, next])

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (dx > 50) prev(); else if (dx < -50) next()
    touchStartX.current = null
  }

  const count = testimonials.length
  const translate = `translateX(-${(index * 100) / count}%)`

  return (
    <div className="relative" onKeyDown={onKeyDown}>
      <div className="overflow-hidden" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: translate, width: `${(count / perView) * 100}%` }}
        >
          {testimonials.map((t) => (
            <div
              key={`${t.name}-${t.projectType}-${t.review.slice(0, 12)}`}
              className="min-w-0 shrink-0 grow-0 px-3"
              style={{ width: `${100 / count}%` }}
            >
              <div className="h-full">
                <TestimonialCard testimonial={t} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={prev}
          disabled={pages <= 1}
          aria-label="Previous testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#102333]/15 bg-white text-[#102333] shadow-sm transition-all duration-300 hover:border-[#FFC928] hover:text-[#FFC928] disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial pages">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Go to testimonial page ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] ${index === i ? 'w-6 bg-[#FFC928]' : 'w-2 bg-[#102333]/20 hover:bg-[#102333]/40'}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={pages <= 1}
          aria-label="Next testimonial"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#102333]/15 bg-white text-[#102333] shadow-sm transition-all duration-300 hover:border-[#FFC928] hover:text-[#FFC928] disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
