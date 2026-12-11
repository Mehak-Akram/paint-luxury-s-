export interface Testimonial {
  name: string
  review: string
  projectType: string
  rating?: number
  role?: string
  demo?: boolean
}

export const testimonials: Testimonial[] = [
  {
    name: 'Sample Customer',
    review: 'Our home looks completely fresh and every room feels brighter.',
    projectType: 'Interior Painting',
    rating: 5,
    demo: true,
  },
  {
    name: 'Sample Customer',
    review: 'Professional, punctual, and the attention to detail was exceptional.',
    projectType: 'Residential Painting',
    rating: 5,
    demo: true,
  },
  {
    name: 'Sample Customer',
    review: 'Flawless exterior painting that has held up beautifully.',
    projectType: 'Exterior Painting',
    rating: 5,
    demo: true,
  },
  {
    name: 'Sample Customer',
    review: 'Our office renovation was completed on schedule with a flawless finish.',
    projectType: 'Commercial Painting',
    rating: 5,
    demo: true,
  },
  {
    name: 'Sample Customer',
    review: 'Surfaces were properly prepared and the final quality exceeded expectations.',
    projectType: 'Cabinet Painting',
    rating: 5,
    demo: true,
  },
  {
    name: 'Sample Customer',
    review: 'Elegant finishes that completely transformed our living space.',
    projectType: 'Decorative Finishes',
    rating: 5,
    demo: true,
  },
]
