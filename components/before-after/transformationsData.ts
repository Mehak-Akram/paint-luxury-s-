export interface TransformationProject {
  title: string
  description: string
  beforeImage: string
  afterImage: string
  beforeAlt: string
  afterAlt: string
}

export const transformationProjects: TransformationProject[] = [
  {
    title: 'Living Room Transformation',
    description: 'Fresh walls, clean trim and a premium finish that brightens the space and frames the room with elegance.',
    beforeImage: '/transformations/living-room-before.jpg',
    afterImage: '/transformations/living-room-after.jpg',
    beforeAlt: 'Living room with dull, faded walls before painting — illustrative example',
    afterAlt: 'Living room with freshly painted walls after painting — illustrative example',
  },
  {
    title: 'Bedroom Transformation',
    description: 'A calming, flawless painted backdrop that adds depth, softness and a refreshed, restful atmosphere.',
    beforeImage: '/transformations/bedroom-before.jpg',
    afterImage: '/transformations/bedroom-after.jpg',
    beforeAlt: 'Bedroom with outdated, faded wall paint before painting — illustrative example',
    afterAlt: 'Bedroom with clean, professionally painted walls after painting — illustrative example',
  },
  {
    title: 'Dining Room Transformation',
    description: 'Elevated color and meticulous finishing that turn an ordinary room into a striking focal point.',
    beforeImage: '/transformations/dining-room-before.jpg',
    afterImage: '/transformations/dining-room-after.jpg',
    beforeAlt: 'Dining room with dull wall colors before painting — illustrative example',
    afterAlt: 'Dining room with fresh, premium wall finishes after painting — illustrative example',
  },
]
