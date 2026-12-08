import { site } from '@/content/site'
import { Section } from '@/components/section'

export function Intro() {
  return (
    <Section order={0}>
      <p className="text-pretty text-muted">{site.intro}</p>
    </Section>
  )
}
