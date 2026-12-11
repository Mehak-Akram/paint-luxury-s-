import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from './socialIcons'

const linkClass = 'text-sm text-gray-600 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FFC928]'

const companyLinks = [
  { label: 'About Us', href: '#why-choose-us' },
  { label: 'Our Projects', href: '#recent-projects' },
  { label: 'Our Process', href: '#our-painting-process' },
  { label: 'Contact', href: '#get-your-free-painting-estimate' },
]

const serviceLinks = [
  { label: 'Interior Painting', href: '#painting-services' },
  { label: 'Exterior Painting', href: '#painting-services' },
  { label: 'Residential Painting', href: '#painting-services' },
  { label: 'Commercial Painting', href: '#painting-services' },
]

const socialLinks = [
  { label: 'Facebook', href: '#', icon: FacebookIcon },
  { label: 'Instagram', href: '#', icon: InstagramIcon },
  { label: 'LinkedIn', href: '#', icon: LinkedInIcon },
]

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-[#102333]/10 bg-white pb-10 pt-16 text-[#102333] sm:pt-20">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 sm:col-span-2 lg:col-span-4">
            <Link href="#" className="inline-flex items-center gap-2.5" aria-label="Luxury home">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#102333]">Luxury</span>
              <span className="mt-1 h-2 w-2 rounded-full bg-[#FFC928]" aria-hidden="true" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-gray-600">
              Premium painting for homes and businesses — flawless finishes, meticulous preparation and professional results on every project.
            </p>
            <span className="block h-1 w-12 rounded-full bg-[#FFC928]" aria-hidden="true" />
          </div>

          <nav aria-label="Company" className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#102333]">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map(l => (
                <li key={l.label}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our Services" className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#102333]">Our Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map(l => (
                <li key={l.label}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#102333]">Contact Information</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#102333]/15 bg-[#102333]/5" aria-hidden="true"><Phone className="h-4 w-4 text-[#FFC928]" /></span>
                <a href="tel:+18005555898" className="transition-colors hover:text-[#FFC928]">+1 (800) 555-LUXURY</a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#102333]/15 bg-[#102333]/5" aria-hidden="true"><Mail className="h-4 w-4 text-[#FFC928]" /></span>
                <a href="mailto:contact@luxury-painting.com" className="transition-colors hover:text-[#FFC928]">contact@luxury-painting.com</a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#102333]/15 bg-[#102333]/5" aria-hidden="true"><MapPin className="h-4 w-4 text-[#FFC928]" /></span>
                <span>New York, NY</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#102333]">Social Media</h4>
            <ul className="flex flex-col gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a href={href} className="flex items-center gap-2.5 text-sm text-gray-600 transition-all duration-200 hover:translate-x-0.5 hover:text-[#FFC928]" aria-label={label}>
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[#102333]/15 bg-[#102333]/5 text-[#102333] transition-colors hover:text-[#FFC928]" aria-hidden="true"><Icon className="h-4 w-4" /></span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#102333]/10 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>&copy; 2026 Luxury Painting Services. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-[#FFC928]">Privacy Policy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#FFC928]">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
