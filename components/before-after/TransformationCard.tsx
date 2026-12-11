import RevealOnScroll from '../RevealOnScroll'
import BeforeAfterSlider from './BeforeAfterSlider'
import type { TransformationProject } from './transformationsData'

interface TransformationCardProps extends TransformationProject {
  index?: number
}

export default function TransformationCard({
  title,
  description,
  beforeImage,
  afterImage,
  beforeAlt = 'Before photo',
  afterAlt = 'After photo',
  index = 0,
}: TransformationCardProps) {
  return (
    <RevealOnScroll delay={index * 100} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#102333]/10 bg-white shadow-lg shadow-[#102333]/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFC928]/40 hover:shadow-2xl hover:shadow-[#102333]/10">
        <div className="relative p-4 pb-0">
          <BeforeAfterSlider
            beforeImage={beforeImage}
            afterImage={afterImage}
            beforeAlt={beforeAlt}
            afterAlt={afterAlt}
          />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <span className="mb-2 h-1 w-8 rounded-full bg-[#FFC928]" aria-hidden="true" />
          <h3 className="font-serif text-xl font-bold tracking-tight text-[#102333] sm:text-2xl">{title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">{description}</p>
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-gray-400">Drag to compare</p>
        </div>
      </article>
    </RevealOnScroll>
  )
}
