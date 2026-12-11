import Image from 'next/image'
import type { RecentProject } from './recentProjectsData'

interface ProjectCardProps {
  project: RecentProject
  onOpen?: (project: RecentProject) => void
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen?.(project)}
      className="group relative block aspect-[16/10] h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-[#183148] text-left shadow-lg shadow-black/30 transition-all duration-300 hover:-translate-y-1 hover:border-[#FFC928]/40 hover:shadow-2xl hover:shadow-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC928]"
      aria-label={`Open ${project.title}`}
    >
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102333]/90 via-[#102333]/20 to-transparent" aria-hidden="true" />

      <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-white/20 bg-[#102333]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#FFC928] shadow-sm">
        {project.category}
      </span>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
        <h3 className="font-serif text-lg font-bold tracking-tight text-white sm:text-xl">{project.title}</h3>
        <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFC928] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          View project
        </span>
      </div>
    </button>
  )
}
