export type ProjectCategory = 'Residential' | 'Commercial' | 'Interior' | 'Exterior'

export interface RecentProject {
  title: string
  category: ProjectCategory
  image: string
  imageAlt: string
}

export const projectCategories: ProjectCategory[] = ['Residential', 'Commercial', 'Interior', 'Exterior']

export const recentProjects: RecentProject[] = [
  {
    title: 'Freshly Painted Living Room',
    category: 'Interior',
    image: '/transformations/living-room-after.jpg',
    imageAlt: 'Living room with freshly painted walls',
  },
  {
    title: 'Residential Home Exterior',
    category: 'Exterior',
    image: '/services/exterior-painting.jpg',
    imageAlt: 'Professional painting of a residential home exterior',
  },
  {
    title: 'Kitchen Cabinet Painting',
    category: 'Residential',
    image: '/services/cabinet-painting.jpg',
    imageAlt: 'Freshly painted kitchen cabinets',
  },
  {
    title: 'Commercial Painting Project',
    category: 'Commercial',
    image: '/services/commercial-painting.jpg',
    imageAlt: 'Professional painting in a commercial interior space',
  },
  {
    title: 'Bedroom Wall Refresh',
    category: 'Interior',
    image: '/transformations/bedroom-after.jpg',
    imageAlt: 'Bedroom with cleanly painted walls',
  },
  {
    title: 'Elegant Dining Room',
    category: 'Residential',
    image: '/transformations/dining-room-after.jpg',
    imageAlt: 'Dining room with fresh premium wall finishes',
  },
]
