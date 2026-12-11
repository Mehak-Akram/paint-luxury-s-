import { BadgeCheck, MessageSquareText, Paintbrush, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface ProcessStepData {
  number: string
  title: string
  description: string
  icon: LucideIcon
}

export const processSteps: ProcessStepData[] = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: "Discuss the customer's painting requirements, preferences and project details.",
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'Surface Preparation',
    description: 'Prepare surfaces, protect furniture and ensure everything is ready for painting.',
    icon: Wrench,
  },
  {
    number: '03',
    title: 'Professional Painting',
    description: 'Apply suitable paint carefully with attention to quality and detail.',
    icon: Paintbrush,
  },
  {
    number: '04',
    title: 'Final Inspection',
    description: 'Review the finished work and ensure the project meets agreed expectations.',
    icon: BadgeCheck,
  },
]
