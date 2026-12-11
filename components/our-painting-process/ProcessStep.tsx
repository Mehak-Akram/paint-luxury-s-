import RevealOnScroll from '../RevealOnScroll'
import type { ProcessStepData } from './processStepsData'

interface ProcessStepProps extends ProcessStepData {
  index?: number
  isLast?: boolean
}

export default function ProcessStep({ number, title, description, icon: Icon, index = 0, isLast = false }: ProcessStepProps) {
  return (
    <RevealOnScroll delay={index * 120} className="h-full">
      <div className="group relative flex h-full flex-col items-center px-4 text-center">
        {!isLast ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[calc(50%+2rem)] right-[calc(-50%+2rem)] top-8 hidden h-px bg-[#102333]/12 lg:block"
          />
        ) : null}

        <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFC928] bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
          <span className="font-serif text-xl font-bold tracking-tight text-[#102333]">{number}</span>
        </span>

        <span className="mt-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFC928]/10 text-[#FFC928] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FFC928] group-hover:text-[#102333]">
          <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
        </span>

        <h3 className="mt-4 font-serif text-lg font-bold tracking-tight text-[#102333]">{title}</h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-600">{description}</p>
      </div>
    </RevealOnScroll>
  )
}
