export type Project = {
  slug: string
  name: string
  summary: string
  url: string
  image: string
}

export const projects: Project[] = [
  {
    slug: 'runeicons',
    name: 'runeicons',
    summary: 'A set of 900+ icons, each drawn in five styles.',
    url: 'https://runeicons.com',
    image: '/projects/runeicons.webp',
  },
  {
    slug: 'nexvyn-ui',
    name: 'nexvyn/ui',
    summary: 'UI components that care about how things feel.',
    url: 'https://ui.nexvyn.dev',
    image: '/projects/nexvyn-ui.webp',
  },
  {
    slug: 'rynix-studio',
    name: 'rynix studio',
    summary: 'Real-time effects for photos, video, and camera.',
    url: 'https://studio.rynix.in/',
    image: '/projects/rynix-studio.webp',
  },
  {
    slug: 'kudos',
    name: 'kudos',
    summary: 'Turn your GitHub stars and X followers into a celebration video.',
    url: 'https://kudos.nexvyn.dev',
    image: '/projects/kudos.webp',
  },
]
