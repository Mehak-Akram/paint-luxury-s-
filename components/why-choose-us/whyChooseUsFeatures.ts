import { Clock, Gem, Scan, UserCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface WhyChooseUsFeature {
  title: string
  description: string
  icon: LucideIcon
}

export const whyChooseUsFeatures: WhyChooseUsFeature[] = [
  {
    title: 'Experienced Professionals',
    description: 'Skilled painters with years of residential experience who treat your home with care and precision.',
    icon: UserCheck,
  },
  {
    title: 'Premium Quality Materials',
    description: 'Top-tier paints and supplies chosen for durability, rich color and a flawless, long-lasting finish.',
    icon: Gem,
  },
  {
    title: 'Attention to Every Detail',
    description: 'Meticulous preparation, clean edges and flawless finishes in every room, corner and trim.',
    icon: Scan,
  },
  {
    title: 'Reliable & Timely Service',
    description: 'Punctual scheduling, clear communication and dependable results from start to finish.',
    icon: Clock,
  },
]
