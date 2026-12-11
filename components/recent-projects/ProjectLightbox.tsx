'use client'

import { useCallback, useEffect } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { RecentProject } from './recentProjectsData'

interface ProjectLightboxProps {
  projects: RecentProject[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function ProjectLightbox({ projects, index, onClose, onPrev, onNext }: ProjectLightboxProps) {
  const project = projects[index]

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') onPrev()
      else if (e.key === 'ArrowRight') onNext()
    },
    [onClose, onPrev, onNext]
  )

  useEffect(() => {
    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [onKeyDown])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070D1F]/90 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} image viewer`}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onClose() }}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#102333]/80 text-white transition-colors hover:border-[#FFC928]/50 hover:text-[#FFC928] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928]"
        aria-label="Close"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#102333]/80 text-white transition-colors hover:border-[#FFC928]/50 hover:text-[#FFC928] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] sm:left-4"
        aria-label="Previous image"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onNext() }}
        className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#102333]/80 text-white transition-colors hover:border-[#FFC928]/50 hover:text-[#FFC928] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928] sm:right-4"
        aria-label="Next image"
      >
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </button>

      <figure className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#102333]">
          <Image src={project.image} alt={project.imageAlt} fill sizes="90vw" className="object-cover object-center" />
        </div>
        <figcaption className="mx-auto mt-4 max-w-3xl text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFC928]">{project.category}</span>
          <h3 className="mt-1 font-serif text-xl font-bold tracking-tight text-white">{project.title}</h3>
          <p className="mt-2 text-xs font-medium tracking-wide text-gray-400">{index + 1} / {projects.length}</p>
        </figcaption>
      </figure>
    </div>
  )
}
