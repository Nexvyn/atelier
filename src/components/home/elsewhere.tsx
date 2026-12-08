import { Fragment } from 'react'
import { site } from '@/content/site'
import { staggerStyle } from '@/components/section'
import { TextLink } from '@/components/text-link'

const elsewhereLinks = [
  { label: 'Email', href: `mailto:${site.email}` },
  ...site.links,
]

export function Elsewhere() {
  return (
    <section className="fade-up" style={staggerStyle(4)} aria-labelledby="elsewhere">
      <h2 id="elsewhere" className="text-sm text-muted">
        Elsewhere
      </h2>
      <p className="mt-1 text-fg">Where to find me online</p>
      <ul className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-fg">
        {elsewhereLinks.map((link, index) => (
          <Fragment key={link.label}>
            {index > 0 && (
              <li aria-hidden className="text-zinc-400 dark:text-zinc-600">
                ·
              </li>
            )}
            <li>
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  )
}
