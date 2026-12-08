export type WorkItem = {
  slug: string
  company: string
  role: string
  start: string
  end: string
  url: string
  logo?: string
  image: string
  highlights: string[]
}

export const workHistory: WorkItem[] = [
  {
    slug: 'rynix-studio',
    company: 'rynix studio',
    role: 'Founder & Lead Engineer',
    start: '2026',
    end: 'Present',
    url: 'https://studio.rynix.in/',
    image: '/projects/rynix-studio.webp',
    highlights: [
      'rynix studio is a browser-based creative tool for turning photos, videos, and live camera feeds into stylized visuals.',
      'An editor with 30+ real-time effects: halftone, ASCII art, dithering, dot grids, shaders, and more.',
      'It works on images, video, and the live camera, and results export straight to your machine.',
    ],
  },
  {
    slug: 'nexvyn-ui',
    company: 'nexvyn/ui',
    role: 'Designer & Developer',
    start: '2025',
    end: 'Present',
    url: 'https://ui.nexvyn.dev',
    logo: '/logos/nexvyn-ui.svg',
    image: '/projects/nexvyn-ui.webp',
    highlights: [
      'nexvyn/ui started because I wanted components that felt right out of the box, not just functional, but considered.',
      'A set of copy-paste components with a full design system underneath.',
      'Every component has a live preview where you can adjust colors and see the result immediately.',
    ],
  },
  {
    slug: 'runeicons',
    company: 'runeicons',
    role: 'Designer & Developer',
    start: '2026',
    end: 'Present',
    url: 'https://runeicons.com',
    logo: '/logos/runeicons.svg',
    image: '/projects/runeicons.webp',
    highlights: [
      'runeicons is an icon set of 900+ icons, every one drawn in five styles so products can switch weight and tone without switching libraries.',
      'The full icon set, drawn as clean vector geometry across five consistent styles.',
      'A docs and browse site at runeicons.com where you can search, preview, and copy what you need.',
    ],
  },
]
