'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ProjectCard from './ProjectCard'
import ProjectLightbox from './ProjectLightbox'
import { projectCategories, recentProjects } from './recentProjectsData'
import type { ProjectCategory, RecentProject } from './recentProjectsData'

const filters = ['All', ...projectCategories] as const
type Filter = (typeof filters)[number]

interface ProjectsGalleryProps {
  projects?: RecentProject[]
  viewAllHref?: string
}

export default function ProjectsGallery({ projects = recentProjects, viewAllHref = '#' }: ProjectsGalleryProps) {
  const [active, setActive] = useState<Filter>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === (active as ProjectCategory))),
    [active, projects]
  )

  const openProject = (project: RecentProject) => {
    const idx = visible.findIndex((p) => p.title === project.title && p.image === project.image)
    setOpenIndex(idx >= 0 ? idx : 0)
  }

  const close = () => setOpenIndex(null)
  const prev = () => setOpenIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length))
  const next = () => setOpenIndex((i) => (i === null ? null : (i + 1) % visible.length))

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="tablist" aria-label="Filter projects by category">
        {filters.map((filter) => {
          const isActive = active === filter
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => { setActive(filter); setOpenIndex(null) }}
              className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-300 sm:px-5 sm:text-sm ${
                isActive
                  ? 'border-[#FFC928] bg-[#FFC928] text-[#102333]'
                  : 'border-white/15 bg-[#183148] text-gray-300 hover:border-[#FFC928]/50 hover:text-white'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 justify-items-stretch justify-center gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 [grid-auto-rows:1fr]">
        {visible.map((project) => (
          <ProjectCard key={`${project.title}-${project.image}`} project={project} onOpen={openProject} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href={viewAllHref}
          className="group inline-flex items-center gap-3 rounded-full border border-[#FFC928]/40 bg-[#FFC928] px-8 py-4 text-sm font-bold text-[#102333] shadow-lg shadow-[#FFC928]/20 transition-all duration-300 hover:bg-[#E5B424] hover:shadow-xl"
        >
          View All Projects
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>

      {openIndex !== null ? (
        <ProjectLightbox projects={visible} index={openIndex} onClose={close} onPrev={prev} onNext={next} />
      ) : null}
    </div>
  )
}
