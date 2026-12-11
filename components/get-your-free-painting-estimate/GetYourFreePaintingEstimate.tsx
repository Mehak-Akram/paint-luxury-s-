import { Mail, MapPin, Phone } from 'lucide-react'
import RevealOnScroll from '../RevealOnScroll'
import EstimateContactForm from './EstimateContactForm'

interface GetYourFreePaintingEstimateProps {
  heading?: string
  description?: string
}

const contactDetails = [
  { icon: Phone, label: 'Call us', value: '+1 (800) 555-LUXURY', href: 'tel:+18005555898' },
  { icon: Mail, label: 'Email us', value: 'contact@luxury-painting.com', href: 'mailto:contact@luxury-painting.com' },
  { icon: MapPin, label: 'Visit us', value: 'New York, NY', href: undefined },
]

export default function GetYourFreePaintingEstimate({
  heading = 'Ready to Transform Your Space?',
  description = 'Tell us about your project and we’ll prepare a clear, no-obligation estimate with premium finishes, meticulous preparation and professional results tailored to your space.',
}: GetYourFreePaintingEstimateProps) {
  return (
    <section id="get-your-free-painting-estimate" className="relative w-full bg-[#102333] py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2A4560] bg-[#183148] px-4 py-1.5 text-xs font-medium text-gray-300">
              <span className="h-2 w-2 rounded-full bg-[#FFC928]" aria-hidden="true" />
              Get Your Free Painting Estimate
            </span>
            <h2 className="mt-5 font-serif text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {heading}
            </h2>
            <span className="mt-5 block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
            <p className="mt-6 max-w-md text-base leading-relaxed text-gray-300 sm:text-lg">{description}</p>

            <ul className="mt-8 space-y-4">
              {contactDetails.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border border-[#2A4560] bg-[#183148] text-[#FFC928]" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm">
                    <span className="block text-xs font-medium uppercase tracking-wide text-gray-400">{label}</span>
                    {href ? (
                      <a href={href} className="font-medium text-white transition-colors hover:text-[#FFC928]">{value}</a>
                    ) : (
                      <span className="font-medium text-white">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          <RevealOnScroll delay={120}>
            <div className="rounded-3xl border border-[#2A4560] bg-[#183148] p-6 shadow-2xl shadow-black/30 sm:p-8">
              <h3 className="font-serif text-xl font-bold tracking-tight text-white">Request a Free Estimate</h3>
              <p className="mb-6 mt-2 text-sm text-gray-400">Fill in the details and we’ll be in touch.</p>
              <EstimateContactForm />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}
