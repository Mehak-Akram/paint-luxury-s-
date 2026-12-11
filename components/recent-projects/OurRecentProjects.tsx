import RevealOnScroll from '../RevealOnScroll'
import ProjectsGallery from './ProjectsGallery'

interface OurRecentProjectsProps {
  heading?: string
  description?: string
}

export default function OurRecentProjects({
  heading = 'Our Work Speaks for Itself',
  description = 'A selection of painting projects that showcase our craftsmanship, attention to detail and premium finishes across homes and commercial spaces.',
}: OurRecentProjectsProps) {
  return (
    <section id="recent-projects" className="relative w-full bg-[#102333] py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2A4560] bg-[#183148] px-4 py-1.5 text-xs font-medium text-gray-300">
            <span className="h-2 w-2 rounded-full bg-[#FFC928]" aria-hidden="true" />
            Portfolio
          </span>
          <h2 className="mt-5 font-serif text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-gray-300 sm:text-lg">{description}</p>
        </RevealOnScroll>

        <div className="mt-12">
          <ProjectsGallery />
        </div>
      </div>
    </section>
  )
}
