import Image from 'next/image'
import RevealOnScroll from '../RevealOnScroll'
import FaqAccordion from './FaqAccordion'
import { faqItems } from './faqData'

interface FrequentlyAskedQuestionsProps {
  heading?: string
  description?: string
}

export default function FrequentlyAskedQuestions({
  heading = 'Frequently Asked Questions',
  description = 'Everything you need to know about our painting process, services and what to expect. Have another question? Just ask.',
}: FrequentlyAskedQuestionsProps) {
  return (
    <section id="frequently-asked-questions" className="relative w-full bg-[#FAF7F2] py-20 text-[#102333] sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll className="lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#102333]/10 bg-[#FFC928]/10 px-4 py-1.5 text-xs font-medium text-[#102333]">
              <span className="h-2 w-2 rounded-full bg-[#FFC928]" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="mt-5 font-serif text-3xl font-black leading-[1.1] tracking-tight text-[#102333] sm:text-4xl lg:text-5xl">
              {heading}
            </h2>
            <span className="mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
            <p className="mt-6 max-w-md text-base leading-relaxed text-gray-600 sm:text-lg">{description}</p>

            <div className="group relative mt-8 aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl border border-[#102333]/10 shadow-lg shadow-[#102333]/5">
              <Image
                src="/services/interior-painting.jpg"
                alt="Professional painter applying premium paint inside a residential home"
                fill
                sizes="(max-width: 1024px) 100vw, 32rem"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102333]/30 to-transparent" aria-hidden="true" />
              <span className="pointer-events-none absolute left-4 top-4 h-1 w-8 rounded-full bg-[#FFC928]" aria-hidden="true" />
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={120}>
            <FaqAccordion items={faqItems} />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}
