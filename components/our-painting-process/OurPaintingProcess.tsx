import RevealOnScroll from '../RevealOnScroll'
import ProcessStep from './ProcessStep'
import { processSteps } from './processStepsData'

interface OurPaintingProcessProps {
  heading?: string
  subtitle?: string
}

export default function OurPaintingProcess({
  heading = 'From Preparation to Perfection',
  subtitle = 'A clear, professional workflow that keeps every project on track — from your first conversation to a meticulous final inspection.',
}: OurPaintingProcessProps) {
  return (
    <section id="our-painting-process" className="relative w-full bg-white py-20 text-[#102333] sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#102333]/10 bg-[#FFC928]/10 px-4 py-1.5 text-xs font-medium text-[#102333]">
            <span className="h-2 w-2 rounded-full bg-[#FFC928]" aria-hidden="true" />
            Our Process
          </span>
          <h2 className="mt-5 font-serif text-3xl font-black leading-[1.1] tracking-tight text-[#102333] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">{subtitle}</p>
        </RevealOnScroll>

        <div className="relative mx-auto mt-14 max-w-6xl">
          <div className="pointer-events-none absolute inset-y-0 left-8 w-px bg-[#102333]/12 lg:hidden" aria-hidden="true" />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <ProcessStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
                icon={step.icon}
                index={index}
                isLast={index === processSteps.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
