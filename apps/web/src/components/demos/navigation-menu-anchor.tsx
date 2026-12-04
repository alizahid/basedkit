'use client'

import { NavigationMenu } from 'basedkit'
import { useRef } from 'react'

type Props = {
  label: string
  sections: Array<{
    label: string
    links: Array<{
      description: string
      label: string
    }>
  }>
}

// the popup lines up with the header, not the trigger, and is as wide as it.
// the ref is why this is a client component
export function NavigationMenuAnchorDemo({ label, sections }: Props) {
  const header = useRef<HTMLElement>(null)

  return (
    <header
      className="flex w-full items-center gap-6 rounded-xl border border-(--gray-a6) px-4 py-2"
      ref={header}
    >
      <span className="font-semibold">basedkit</span>

      <NavigationMenu.Root anchor={header} aria-label={label}>
        <NavigationMenu.List>
          {sections.map((section) => (
            <NavigationMenu.Item key={section.label}>
              <NavigationMenu.Trigger>{section.label}</NavigationMenu.Trigger>

              <NavigationMenu.Content className="sm:grid-cols-3">
                {section.links.map((link) => (
                  <NavigationMenu.Link
                    description={link.description}
                    href="#"
                    key={link.label}
                  >
                    {link.label}
                  </NavigationMenu.Link>
                ))}
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          ))}
        </NavigationMenu.List>
      </NavigationMenu.Root>
    </header>
  )
}
