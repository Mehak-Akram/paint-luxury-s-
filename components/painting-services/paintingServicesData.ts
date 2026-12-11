export interface PaintingService {
  title: string
  description: string
  image: string
  imageAlt: string
  href?: string
}

export const paintingServices: PaintingService[] = [
  {
    title: 'Interior Painting',
    description: 'Flawless walls, ceilings and trim with premium paints and meticulous finishes for every room in your home.',
    image: '/services/interior-painting.jpg',
    imageAlt: 'Professional painter painting an interior residential wall with a paint roller',
  },
  {
    title: 'Exterior Painting',
    description: 'Protect and beautify your home’s façade with durable, weather-resistant paints and expert craftsmanship.',
    image: '/services/exterior-painting.jpg',
    imageAlt: 'Painter on a ladder painting the exterior of a house',
  },
  {
    title: 'Residential Painting',
    description: 'Complete painting solutions for homes of every size, from single rooms to full renovations.',
    image: '/services/residential-painting.jpg',
    imageAlt: 'Professional painter applying paint to a residential wall',
  },
  {
    title: 'Commercial Painting',
    description: 'Professional painting for offices, retail and commercial spaces, minimizing downtime and maximizing impact.',
    image: '/services/commercial-painting.jpg',
    imageAlt: 'Professional painters painting a large commercial interior space',
  },
  {
    title: 'Cabinet Painting',
    description: 'Transform kitchens and bathrooms by refinishing cabinets with a smooth, premium, lasting finish.',
    image: '/services/cabinet-painting.jpg',
    imageAlt: 'Freshly painted white kitchen cabinets in a bright home interior',
  },
  {
    title: 'Decorative Finishes',
    description: 'Add character with textured plasters, faux finishes, stencils and accent walls tailored to your style.',
    image: '/services/decorative-finishes.jpg',
    imageAlt: 'Textured painted wall surface with a decorative finish',
  },
]
