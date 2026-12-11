import RevealOnScroll from '../RevealOnScroll'
import PaintingServiceCard from './PaintingServiceCard'
import { paintingServices } from './paintingServicesData'

interface PaintingServicesProps {
  heading?: string
  subtitle?: string
}

export default function PaintingServices({
  heading = 'Our Professional Painting Services',
  subtitle = 'From flawless interiors to lasting exteriors, we deliver premium painting craftsmanship tailored to your space.',
}: PaintingServicesProps) {
  return (
    <section id="painting-services" className="relative w-full bg-[#102333] py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2A4560] bg-[#183148] px-4 py-1.5 text-xs font-medium text-gray-300">
            <span className="h-2 w-2 rounded-full bg-[#FFC928]" aria-hidden="true" />
            What We Do
          </span>
          <h2 className="mt-5 font-serif text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <span className="mx-auto mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-gray-300 sm:text-lg">{subtitle}</p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {paintingServices.map((service, index) => (
            <PaintingServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
              imageAlt={service.imageAlt}
              href={service.href}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
