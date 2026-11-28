import * as stylex from '@stylexjs/stylex'
import { type ComponentProps } from 'react'

import { type ColorToken } from '#lib/colors.js'
import { type RadiusToken, radii } from '#lib/radii.js'
import { merge } from '#lib/stylex.js'

export type BadgeProps = Omit<ComponentProps<'span'>, 'color'> & {
  color?: ColorToken | 'gray'
  highContrast?: boolean
  radius?: RadiusToken
  size?: '1' | '2' | '3'
  variant?: 'solid' | 'soft' | 'surface' | 'outline'
}

export function Badge({
  className,
  color,
  highContrast,
  radius,
  size = '1',
  style,
  variant = 'soft',
  ...props
}: BadgeProps) {
  return (
    <span
      data-accent={color}
      {...props}
      {...merge(
        stylex.props(
          styles.main,
          variants[variant],
          highContrast && contrast[variant],
          sizes[size],
          radius && radii[radius],
        ),
        className,
        style,
      )}
    />
  )
}

// an InlineIcon somewhere inside
const hasIcon = ':has([data-inline-icon])'

// ported from radix themes' badge.css, with a tighter gap and extra inline
// padding on a pill. an icon beside the text goes in an InlineIcon, which
// works out its own place
const styles = stylex.create({
  main: {
    // a rounded end cuts into the corners, so the text beside one gets more
    // room: none until the radius is half the pill's, then up to the fifth of
    // it that a full pill takes (1 - pi / 4). the pill's radius is half the
    // badge's height
    '--badge-edge':
      'calc(max(0px, min(var(--outer-radius), var(--badge-pill)) - var(--badge-pill) / 2) * 0.4292)',
    // with an InlineIcon the padding is halfway between the text's usual
    // distance from the edge and the icon's: an icon is much closer to its
    // edge, and the full padding across from it looks lopsided
    '--badge-padding-balanced':
      'calc((var(--badge-padding) + var(--badge-edge) * 1.5 + var(--badge-padding-block)) / 2)',
    '--badge-pill': 'calc(0.5lh + var(--badge-padding-block))',
    // an InlineIcon moves out of that padding to sit as far from the edge as
    // from the top and the bottom. in a rounded end it keeps half of the
    // text's extra room: dead centre suits a round glyph, but leaves the
    // corners of a square one against the curve. it moves out on both of its
    // sides, as it can't tell which edge it is at, and the gap makes up for
    // the side that faces the text
    '--inline-icon-edge':
      'calc((var(--badge-padding-block) - var(--badge-padding) - var(--badge-edge) / 2) / 2)',
    alignItems: 'center',
    backgroundColor: 'var(--badge-background)',
    boxShadow: 'var(--badge-shadow)',
    color: 'var(--badge-color)',
    display: 'inline-flex',
    flexShrink: 0,
    fontWeight: '500',
    gap: {
      [hasIcon]: 'calc(var(--badge-gap) - var(--inline-icon-edge))',
      default: 'var(--badge-gap)',
    },
    // not stretched by a flex or grid parent
    height: 'fit-content',
    paddingBlock: 'var(--badge-padding-block)',
    paddingInline: {
      [hasIcon]: 'var(--badge-padding-balanced)',
      default: 'calc(var(--badge-padding) + var(--badge-edge))',
    },
    // no cursor of its own, so it keeps a parent's, a link's pointer for
    // instance. text that can't be selected gets the arrow instead of the
    // text cursor when no parent sets one
    userSelect: 'none',
    whiteSpace: 'nowrap',
  },
})

// variants only set variables, the main style decides where they apply
const variants = stylex.create({
  outline: {
    '--badge-background': 'transparent',
    '--badge-color': 'var(--accent-a11)',
    '--badge-shadow': 'inset 0 0 0 1px var(--accent-a8)',
  },
  soft: {
    '--badge-background': 'var(--accent-a3)',
    '--badge-color': 'var(--accent-a11)',
    '--badge-shadow': 'none',
  },
  solid: {
    '--badge-background': 'var(--accent-9)',
    '--badge-color': 'var(--accent-contrast)',
    '--badge-shadow': 'none',
  },
  surface: {
    '--badge-background': 'var(--accent-surface)',
    '--badge-color': 'var(--accent-a11)',
    '--badge-shadow': 'inset 0 0 0 1px var(--accent-a6)',
  },
})

const contrast = stylex.create({
  outline: {
    '--badge-color': 'var(--accent-12)',
    '--badge-shadow':
      'inset 0 0 0 1px var(--accent-a7), inset 0 0 0 1px var(--gray-a11)',
  },
  soft: {
    '--badge-color': 'var(--accent-12)',
  },
  solid: {
    '--badge-background': 'var(--accent-12)',
    '--badge-color': 'var(--accent-1)',
  },
  surface: {
    '--badge-color': 'var(--accent-12)',
  },
})

const sizes = stylex.create({
  1: {
    '--badge-gap': 'var(--ui-spacing)',
    '--badge-padding': 'calc(var(--ui-spacing) * 1.5)',
    '--badge-padding-block': 'calc(var(--ui-spacing) * 0.5)',
    '--outer-radius': 'var(--ui-radius-xs)',
    borderRadius: 'var(--ui-radius-xs)',
    fontSize: 'var(--ui-text-xs)',
    lineHeight: 'var(--ui-text-xs--line-height)',
  },
  2: {
    '--badge-gap': 'var(--ui-spacing)',
    '--badge-padding': 'calc(var(--ui-spacing) * 2)',
    '--badge-padding-block': 'var(--ui-spacing)',
    '--outer-radius': 'var(--ui-radius-sm)',
    borderRadius: 'var(--ui-radius-sm)',
    fontSize: 'var(--ui-text-xs)',
    lineHeight: 'var(--ui-text-xs--line-height)',
  },
  3: {
    '--badge-gap': 'calc(var(--ui-spacing) * 1.5)',
    '--badge-padding': 'calc(var(--ui-spacing) * 2.5)',
    '--badge-padding-block': 'var(--ui-spacing)',
    '--outer-radius': 'var(--ui-radius-sm)',
    borderRadius: 'var(--ui-radius-sm)',
    fontSize: 'var(--ui-text-sm)',
    lineHeight: 'var(--ui-text-sm--line-height)',
  },
})
