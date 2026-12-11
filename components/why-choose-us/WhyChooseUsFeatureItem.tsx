import RevealOnScroll from '../RevealOnScroll'
import type { WhyChooseUsFeature } from './whyChooseUsFeatures'

interface WhyChooseUsFeatureItemProps extends WhyChooseUsFeature {
  index?: number
}

export default function WhyChooseUsFeatureItem({ title, description, icon: Icon, index = 0 }: WhyChooseUsFeatureItemProps) {
  return (
    <RevealOnScroll delay={index * 100} className="h-full">
      <div className="group relative flex h-full items-start gap-4 rounded-3xl border border-transparent p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC928]/25 hover:bg-[#FFC928]/[0.04] hover:shadow-lg hover:shadow-[#FFC928]/10 sm:p-6">
        <span
          className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#FFC928] text-[#102333] shadow-md shadow-[#FFC928]/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E5B424]"
          aria-hidden="true"
        >
          <Icon className="h-6 w-6 transition-transform duration-300" strokeWidth={2} />
        </span>
        <div>
          <h3 className="font-serif text-lg font-extrabold tracking-tight text-[#102333]">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#FFC928] align-middle" aria-hidden="true" />
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
        </div>
      </div>
    </RevealOnScroll>
  )
}
