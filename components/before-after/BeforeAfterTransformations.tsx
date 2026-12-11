import RevealOnScroll from '../RevealOnScroll'
import TransformationCard from './TransformationCard'
import { transformationProjects } from './transformationsData'

interface BeforeAfterTransformationsProps {
  heading?: string
  subtitle?: string
}

export default function BeforeAfterTransformations({
  heading = 'A Fresh Look Changes Everything',
  subtitle = 'See the transformation of our painting projects.',
}: BeforeAfterTransformationsProps) {
  return (
    <section id="before-after" className="relative w-full bg-white py-20 text-[#102333] sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#102333]/10 bg-[#FFC928]/10 px-4 py-1.5 text-xs font-medium text-[#102333]">
            <span className="h-2 w-2 rounded-full bg-[#FFC928]" aria-hidden="true" />
            Transformations
          </span>
          <h2 className="mt-5 font-serif text-3xl font-black leading-[1.1] tracking-tight text-[#102333] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">{subtitle}</p>
          <p className="mt-3 text-xs font-medium uppercase tracking-wide text-gray-400">Illustrative examples</p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {transformationProjects.map((project, index) => (
            <TransformationCard
              key={project.title}
              title={project.title}
              description={project.description}
              beforeImage={project.beforeImage}
              afterImage={project.afterImage}
              beforeAlt={project.beforeAlt}
              afterAlt={project.afterAlt}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
