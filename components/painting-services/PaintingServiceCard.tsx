import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import RevealOnScroll from '../RevealOnScroll'
import type { PaintingService } from './paintingServicesData'

interface PaintingServiceCardProps extends PaintingService {
  index?: number
}

export default function PaintingServiceCard({
  title,
  description,
  image,
  imageAlt,
  href = '#',
  index = 0,
}: PaintingServiceCardProps) {
  return (
    <RevealOnScroll delay={index * 100} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#2A4560]/80 bg-[#183148] shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FFC928]/50 hover:shadow-2xl hover:shadow-black/40">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102333]/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
          <span className="pointer-events-none absolute left-4 top-4 h-1 w-8 rounded-full bg-[#FFC928]" aria-hidden="true" />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-serif text-xl font-bold tracking-tight text-white sm:text-2xl">{title}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-300">{description}</p>
          <Link
            href={href}
            className="group/link mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#FFC928] transition-colors duration-300 hover:text-[#E5B424]"
          >
            <span className="border-b border-[#FFC928]/40 pb-0.5 transition-colors duration-300 group-hover/link:border-[#FFC928]">
              Explore Service
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </RevealOnScroll>
  )
}
