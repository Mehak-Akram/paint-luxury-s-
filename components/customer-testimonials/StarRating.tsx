import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  max?: number
  className?: string
}

export default function StarRating({ rating, max = 5, className }: StarRatingProps) {
  const clamped = Math.max(0, Math.min(max, rating))
  return (
    <div className={`inline-flex items-center gap-0.5 ${className ?? ''}`} role="img" aria-label={`${clamped} out of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => {
        const fillPct = Math.max(0, Math.min(1, clamped - i))
        return (
          <span key={i} className="relative inline-block h-4 w-4" aria-hidden="true">
            <Star className="absolute inset-0 h-4 w-4 text-[#102333]/15" strokeWidth={1.5} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fillPct * 100}%` }}>
              <Star className="h-4 w-4 fill-[#FFC928] text-[#FFC928]" strokeWidth={1.5} />
            </span>
          </span>
        )
      })}
    </div>
  )
}
