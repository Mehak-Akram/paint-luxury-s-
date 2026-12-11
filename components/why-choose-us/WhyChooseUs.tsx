import Image from 'next/image'
import RevealOnScroll from '../RevealOnScroll'
import WhyChooseUsFeatureItem from './WhyChooseUsFeatureItem'
import { whyChooseUsFeatures } from './whyChooseUsFeatures'

interface WhyChooseUsProps {
  heading?: string
  description?: string
  imageSrc?: string
  imageAlt?: string
}

export default function WhyChooseUs({
  heading = 'Why Homeowners Choose Us',
  description = 'We combine skilled craftsmanship, premium materials and meticulous attention to detail to deliver flawless, lasting results — every time.',
  imageSrc = '/hero-painter.jpg',
  imageAlt = 'Professional painter applying premium paint inside a residential home',
}: WhyChooseUsProps) {
  return (
    <section id="why-choose-us" className="relative w-full bg-white py-20 text-[#102333] sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <RevealOnScroll className="max-w-2xl">
          <h2 className="font-serif text-3xl font-black leading-[1.1] tracking-tight text-[#102333] sm:text-4xl lg:text-5xl">
            {heading}
          </h2>
          <span className="mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">{description}</p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll className="w-full">
            <div className="group relative w-full overflow-hidden rounded-3xl border border-[#102333]/10 bg-gray-50 shadow-xl shadow-[#102333]/10 transition-shadow duration-500 hover:shadow-2xl hover:shadow-[#102333]/15">
              <div className="relative aspect-[2/3] w-full">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <span
                className="pointer-events-none absolute -bottom-px left-6 right-6 h-1 rounded-full bg-[#FFC928] opacity-80 transition-opacity duration-500 group-hover:opacity-100 sm:left-8 sm:right-8"
                aria-hidden="true"
              />
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-1">
            {whyChooseUsFeatures.map((feature, index) => (
              <WhyChooseUsFeatureItem
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
