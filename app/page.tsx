import Link from 'next/link'
import Image from 'next/image'
import { Menu, Home as HomeIcon, Building2, Paintbrush, Briefcase, CheckCircle2 } from 'lucide-react'
import WhyChooseUs from '../components/why-choose-us/WhyChooseUs'
import PaintingServices from '../components/painting-services/PaintingServices'
import BeforeAfterTransformations from '../components/before-after/BeforeAfterTransformations'
import OurRecentProjects from '../components/recent-projects/OurRecentProjects'
import OurPaintingProcess from '../components/our-painting-process/OurPaintingProcess'
import CustomerTestimonials from '../components/customer-testimonials/CustomerTestimonials'
import FrequentlyAskedQuestions from '../components/frequently-asked-questions/FrequentlyAskedQuestions'
import GetYourFreePaintingEstimate from '../components/get-your-free-painting-estimate/GetYourFreePaintingEstimate'
import Footer from '../components/footer/Footer'

// Reusable Service Card Component for Part 1
function ServiceCard({ title, desc, icon }: { title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="group flex h-full w-full flex-col rounded-2xl border border-[#2A4560]/80 bg-[#183148] p-6 shadow-xl shadow-black/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFC928]/60 hover:shadow-2xl sm:p-6">
      <div className="mb-5 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-[#2A4560] bg-[#102333] shadow-inner transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="mb-2 font-serif text-lg font-bold tracking-tight text-white sm:text-xl">{title}</h3>
      <p className="text-sm leading-relaxed text-gray-300">{desc}</p>
    </div>
  )
}

// Reusable Info Column Component for Part 2
function InfoColumn({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4 p-6 rounded-3xl transition-all hover:bg-gray-50 border border-transparent hover:border-gray-100">
      <div className="w-12 h-12 rounded-2xl bg-[#FFC928] flex items-center justify-center flex-shrink-0 text-[#102333] shadow-md shadow-[#FFC928]/20">
        <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
      </div>
      <div>
        <h4 className="font-extrabold text-[#102333] text-lg mb-2 font-serif tracking-tight">{title}</h4>
        <p className="text-sm text-gray-600 font-normal leading-relaxed">{desc}</p>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#102333] text-white selection:bg-[#FFC928] selection:text-[#102333]">
      {/* 1. Navbar */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-12 md:px-16 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl font-bold tracking-tight text-white font-serif">Luxury</span>
          <span className="w-2 h-2 rounded-full bg-[#FFC928] mt-1"></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-gray-300">
          <Link href="#" className="text-white hover:text-[#FFC928] transition-colors">Home</Link>
          <Link href="#" className="hover:text-[#FFC928] transition-colors">Babtimers</Link>
          <Link href="#" className="hover:text-[#FFC928] transition-colors">Names</Link>
          <Link href="#" className="hover:text-[#FFC928] transition-colors">Services</Link>
          <Link href="#" className="hover:text-[#FFC928] transition-colors">Contrts</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="#" 
            className="bg-[#FFC928] hover:bg-[#E5B424] text-[#102333] px-6 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-[#FFC928]/20"
          >
            Booking 
          </Link>
          <button className="md:hidden text-white p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative bg-[#102333] pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-20 lg:pb-12">
        {/* Background decorative gold rings, clipped to this layer so they never cover content or the service cards */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-[-5%] right-[-10%] w-[550px] h-[550px] rounded-full border border-[#FFC928]/15"></div>
          <div className="absolute top-[10%] right-[-5%] w-[420px] h-[420px] rounded-full border border-[#D4AF37]/10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left side: Heading, description, CTA buttons, service label */}
          <div className="lg:col-span-7 space-y-3">

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight !leading-[1.08] font-serif max-w-2xl">
              Quality Painting,<br />
              Stunning<br />
              Finishes
            </h1>

            <p className="text-gray-300 text-base sm:text-lg max-w-lg leading-relaxed font-light">
              Meticulous painting painting, the essence of exterior interior covering and detail styling. We have professional painting master painting service.
            </p>

            
          </div>

          {/* Right side: Large circular residential-painter photograph with decorative yellow/gold circular borders */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative aspect-square w-[300px] sm:w-[380px] lg:w-[460px]">
              {/* Outer thin overlapping circular outline 1 (Yellow) */}
              <div className="absolute -inset-3 sm:-inset-4 rounded-full border border-[#FFC928]/50 pointer-events-none"></div>
              {/* Outer thin overlapping circular outline 2 (Gold) */}
              <div className="absolute -inset-6 sm:-inset-8 rounded-full border border-[#D4AF37]/30 pointer-events-none"></div>

              {/* Circular professional painter photograph */}
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#FFC928] bg-[#183148] shadow-2xl shadow-black/40">
                <Image
                  src="/color.png"
                  alt="Adult painter in white uniform painting an indoor wall with a roller"
                  fill
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 380px, 460px"
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Part 1: Four service cards straddling the navy-hero / white-section boundary, always rendered above both backgrounds */}
      <div className="relative z-30 mt-12 mx-auto w-full max-w-7xl px-6 sm:px-12 md:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-fr items-stretch">
          <ServiceCard
            title="Residential Painting"
            desc="Precision and detail for every room in your home, with flawless finishes."
            icon={<HomeIcon className="w-6 h-6 text-[#FFC928]" />}
          />
          <ServiceCard
            title="Commercial Painting"
            desc="Reliable, high-quality painting for offices, retail and commercial spaces."
            icon={<Building2 className="w-6 h-6 text-[#FFC928]" />}
          />
          <ServiceCard
            title="Interior Painting"
            desc="Custom interior finishes that enhance comfort, light and style."
            icon={<Paintbrush className="w-6 h-6 text-[#FFC928]" />}
          />
          <ServiceCard
            title="Professional Portfolio"
            desc="A collection highlighting our meticulous artistry and execution."
            icon={<Briefcase className="w-6 h-6 text-[#FFC928]" />}
          />
        </div>
      </div>

      {/* Part 2: White Information Section (top padding clears the overlapping service cards) */}
      <section className="relative z-10 -mt-8 bg-white pt-12 pb-20 text-[#102333] lg:-mt-12 lg:pt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <InfoColumn 
              title="Residential & Commercial" 
              desc="High luxury durability finishes coat with premium painting quality standards for every ceiling and wall surface." 
            />
            <InfoColumn 
              title="Customer Testimonials" 
              desc="Positive feedback from our delighted clients, craftsmanship structured to meet your explicit design roadmap." 
            />
            <InfoColumn 
              title="Expert Finishing" 
              desc="Unmatched execution, surface mastery and meticulous coat for your spaces and aesthetic elegance." 
            />
          </div>
        </div>
      </section>

      {/* Part 3: Why Choose Us (premium editorial section) */}
      <WhyChooseUs />

      {/* Part 4: Our Painting Services */}
      <PaintingServices />

      {/* Part 5: Before & After Transformations */}
      <BeforeAfterTransformations />

      {/* Part 6: Our Recent Projects */}
      <OurRecentProjects />

      {/* Part 7: Our Painting Process */}
      <OurPaintingProcess />

      {/* Part 8: Customer Testimonials */}
      <CustomerTestimonials />

      {/* Part 9: Frequently Asked Questions */}
      <FrequentlyAskedQuestions />

      {/* Part 10: Get Your Free Painting Estimate */}
      <GetYourFreePaintingEstimate />

      {/* Complete Footer Section */}
      <Footer />
    </div>
  )
}
