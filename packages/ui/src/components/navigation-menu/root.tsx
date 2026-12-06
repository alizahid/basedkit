'use client'

import {
  NavigationMenu as Component,
  type NavigationMenuRootProps as ComponentProps,
  type NavigationMenuPositionerProps,
} from '@base-ui/react/navigation-menu'
import * as stylex from '@stylexjs/stylex'
import { type CSSProperties, use } from 'react'

import { type ColorToken } from '#lib/colors.js'
import { type RadiusToken } from '#lib/radii.js'
import { merge } from '#lib/stylex.js'
import { ThemeContext } from '#lib/theme.js'

import { ContentContext } from './content.js'

export type NavigationMenuRootProps = Omit<
  ComponentProps,
  'className' | 'color' | 'style'
> &
  Pick<
    NavigationMenuPositionerProps,
    'align' | 'anchor' | 'side' | 'sideOffset'
  > & {
    className?: string
    // tints the active link, and the hover and open states to match it.
    // without one, the active link takes the theme's accent and the rest stay
    // gray
    color?: ColorToken | 'gray'
    // the active item: darker text when soft, a darker fill when solid
    highContrast?: boolean
    // the corners of the items in the list. the rows in a popup follow the
    // popup's corners instead
    radius?: RadiusToken
    style?: CSSProperties
    // the active item: tinted (soft, the default) or filled with the accent
    // (solid). a submenu's root takes its parent's unless it sets one
    variant?: 'soft' | 'solid'
  }

// links for getting around a site, some of which open a popup of more links.
// one popup is shared by every trigger and moves and resizes between them;
// the root renders it, so there is no portal or positioner to assemble.
// `side`, `align` and `sideOffset` place it. `anchor` (an element or a ref)
// puts it under that element instead, as wide as it and lined up with its
// start, for a menu that spans a header; horizontal menus only. put a
// vertical root inside a Content for a submenu: it becomes an item of that
// list. radix themes has no navigation menu, so the look is our own
export function Root({
  align,
  anchor,
  children,
  className,
  color,
  highContrast,
  orientation = 'horizontal',
  radius,
  side,
  sideOffset = 8,
  style,
  variant,
  ...props
}: NavigationMenuRootProps) {
  const nested = use(ContentContext)
  const theme = use(ThemeContext)
  const vertical = orientation === 'vertical'
  const anchored = Boolean(anchor) && !(vertical || nested)
  // how the items look, on the root and again on the portaled popup
  const look = [
    color && styles.tinted,
    variant && variants[variant],
    highContrast && contrast[variant ?? 'soft'],
  ]

  return (
    <Component.Root
      {...props}
      data-accent={color}
      orientation={orientation}
      render={nested ? <li /> : undefined}
      {...merge(
        stylex.props(
          styles.main,
          vertical && styles.vertical,
          look,
          radius && radii[radius],
        ),
        className,
        style,
      )}
    >
      {children}

      <Component.Portal>
        <Component.Positioner
          align={align ?? (vertical || anchored ? 'start' : 'center')}
          anchor={anchored ? anchor : undefined}
          // an anchor may span the screen, and the popup matches it
          collisionPadding={anchored ? 0 : 8}
          side={side ?? (vertical ? 'inline-end' : 'bottom')}
          sideOffset={sideOffset}
          {...stylex.props(styles.positioner, anchored && styles.anchored)}
        >
          {/* portaled out of the provider's element, so its colors are set
              again for everything inside */}
          <Component.Popup
            data-accent={color ?? theme.accent}
            data-gray={theme.gray}
            {...stylex.props(styles.popup, anchored && styles.anchored, look)}
          >
            <Component.Viewport {...stylex.props(styles.viewport)} />
          </Component.Popup>
        </Component.Positioner>
      </Component.Portal>
    </Component.Root>
  )
}

const hidden = ':is([data-starting-style], [data-ending-style])'
const still = '@media (prefers-reduced-motion: reduce)'

const styles = stylex.create({
  // the positioner and the popup are as wide as the anchor, and the content
  // fills them
  anchored: {
    '--navigation-content-max-width': 'none',
    '--navigation-content-width': '100%',
    maxWidth: 'none',
    width: 'var(--anchor-width)',
  },
  main: {
    minWidth: 'max-content',
  },
  popup: {
    backgroundColor: 'var(--panel-background)',
    borderRadius: 'var(--ui-radius-xl)',
    boxShadow: 'var(--panel-shadow)',
    color: 'var(--gray-12)',
    height: 'var(--popup-height)',
    opacity: {
      [hidden]: 0,
      default: null,
    },
    outline: 'none',
    position: 'relative',
    transform: {
      [hidden]: 'scale(0.97)',
      default: null,
    },
    transformOrigin: 'var(--transform-origin)',
    // closes faster than it opens
    transitionDuration: {
      ':is([data-ending-style])': '150ms',
      default: '300ms',
    },
    transitionProperty: {
      [still]: 'none',
      default: 'opacity, transform, width, height',
    },
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    width: 'var(--popup-width)',
  },
  positioner: {
    // fills the gap to the trigger, so the pointer can cross it without the
    // popup closing
    '::before': {
      content: '""',
      inset: 'calc(var(--ui-spacing) * -2.5)',
      position: 'absolute',
    },
    height: 'var(--positioner-height)',
    maxWidth: 'var(--available-width)',
    transitionDuration: '300ms',
    // slides from one trigger to the next, but not into place on opening
    transitionProperty: {
      ':is([data-instant])': 'none',
      [still]: 'none',
      default: 'top, left, right, bottom',
    },
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    width: 'var(--positioner-width)',
    zIndex: 1,
  },
  tinted: {
    '--navigation-hover': 'var(--accent-a3)',
  },
  // a column of full-width items, whose chevrons point at the popup beside
  // them
  vertical: {
    '--navigation-direction': 'column',
    '--navigation-icon-open': {
      ':dir(rtl)': '90deg',
      default: '-90deg',
    },
    '--navigation-icon-rotate': {
      ':dir(rtl)': '90deg',
      default: '-90deg',
    },
    '--navigation-item-justify': 'space-between',
    '--navigation-item-width': '100%',
  },
  viewport: {
    borderRadius: 'inherit',
    height: '100%',
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
  },
})

// what an active item looks like, set on the root and the popup alike. soft
// is also the items' fallback. the muted text (a trigger's chevron, a link's description) takes the item's
// own color on a solid fill, where gray would be lost
const variants = stylex.create({
  soft: {
    '--navigation-active': 'var(--accent-a3)',
    '--navigation-active-color': 'var(--accent-a11)',
    '--navigation-active-muted': 'var(--gray-a11)',
  },
  solid: {
    '--navigation-active': 'var(--accent-9)',
    '--navigation-active-color': 'var(--accent-contrast)',
    '--navigation-active-muted': 'currentColor',
    '--navigation-active-outline-offset': '2px',
  },
})

const contrast = stylex.create({
  soft: {
    '--navigation-active-color': 'var(--accent-12)',
  },
  solid: {
    '--navigation-active': 'var(--accent-12)',
    '--navigation-active-color': 'var(--accent-1)',
  },
})

// biome-ignore assist/source/useSortedKeys: smallest to largest
const radii = stylex.create({
  xs: { '--navigation-item-radius': 'var(--ui-radius-xs)' },
  sm: { '--navigation-item-radius': 'var(--ui-radius-sm)' },
  md: { '--navigation-item-radius': 'var(--ui-radius-md)' },
  lg: { '--navigation-item-radius': 'var(--ui-radius-lg)' },
  xl: { '--navigation-item-radius': 'var(--ui-radius-xl)' },
  '2xl': { '--navigation-item-radius': 'var(--ui-radius-2xl)' },
  '3xl': { '--navigation-item-radius': 'var(--ui-radius-3xl)' },
  '4xl': { '--navigation-item-radius': 'var(--ui-radius-4xl)' },
  none: { '--navigation-item-radius': '0px' },
  full: { '--navigation-item-radius': 'calc(infinity * 1px)' },
})
