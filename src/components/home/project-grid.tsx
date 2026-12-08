import { projects } from '@/content/projects'
import { Section } from '@/components/section'
import { ScreenshotLightbox } from '@/components/screenshot-lightbox'
import { TextLink } from '@/components/text-link'

export function ProjectGrid() {
  return (
    <Section title="Selected Projects" order={1}>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <div key={project.slug} className="space-y-2">
            <ScreenshotLightbox
              src={project.image}
              alt={project.name}
              priority={index < 2}
            />
            <h3 className="font-medium text-fg">
              <TextLink href={project.url}>{project.name}</TextLink>
            </h3>
            <p className="mt-0.5 text-sm text-pretty text-muted">
              {project.summary}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
