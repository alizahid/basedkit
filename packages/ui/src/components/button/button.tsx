'use client'

import {
  Button as Component,
  type ButtonProps as ComponentProps,
} from '@base-ui/react/button'
import * as stylex from '@stylexjs/stylex'
import { type CSSProperties, type ReactNode } from 'react'

import { Spinner } from '#components/spinner/spinner.js'
import { type ColorToken } from '#lib/colors.js'
import { type RadiusToken, radii } from '#lib/radii.js'
import { smart } from '#lib/smart-radius.js'
import { merge } from '#lib/stylex.js'

export type ButtonProps = ComponentProps & {
  className?: string
  color?: ColorToken | 'gray'
  disabled?: boolean
  highContrast?: boolean
  loading?: boolean
  radius?: RadiusToken
  size?: '1' | '2' | '3' | '4'
  smartRadius?: boolean
  style?: CSSProperties
  variant?: 'solid' | 'soft' | 'surface' | 'outline' | 'ghost'
}

// internal: Button plus `xstyle`, extra stylex styles for components built on
// it (IconButton). not exported from the package
export function ButtonBase({
  children,
  className,
  color,
  disabled,
  highContrast,
  loading,
  radius,
  size = '2',
  smartRadius,
  style,
  variant = 'solid',
  xstyle,
  ...props
}: ButtonProps & {
  xstyle?: stylex.StyleXStyles
}) {
  return (
    <Component
      aria-busy={loading || undefined}
      data-accent={color}
      data-smart-icon=""
      disabled={loading || disabled}
      // or it would drop the focus when it starts to load
      focusableWhenDisabled={loading}
      {...props}
      {...merge(
        stylex.props(
          styles.main,
          variants[variant],
          highContrast && contrast[variant],
          sizes[size],
          radius && radii[radius],
          smart(smartRadius),
          xstyle,
        ),
        className,
        style,
      )}
    >
      {/* keeps the button's width while the spinner shows */}
      <Spinner loading={Boolean(loading)} size={size}>
        {children}
      </Spinner>

      {/* the spinner hides them from screen readers too, and they are the
          button's name */}
      {loading ? <span {...stylex.props(styles.name)}>{children}</span> : null}
    </Component>
  )
}

// the same component, typed without `xstyle`
export const Button: (props: ButtonProps) => ReactNode = ButtonBase

// stylex doesn't order these against each other, so they must not overlap.
// data-disabled rather than :disabled so links rendered as buttons match too.
// a button that has opened a popup keeps its hover look and ignores presses
const off = ':is([data-disabled])'
const open = ':is([data-popup-open]:not([data-disabled]))'
const hover = ':is(:hover:not(:active, [data-disabled], [data-popup-open]))'
const active = ':is(:active:not([data-disabled], [data-popup-open]))'

// an icon beside the text: an svg that starts or ends the button, or does so
// inside the spinner's wrapper while it loads, so the width holds. text is not
// an element, so an svg first in the button may as well be last: the padding
// on both sides moves, whichever edge the icon is at
const svg = '> svg:is(:first-child, :last-child)'
const loadingSvg =
  '> span > span[aria-hidden] > svg:is(:first-child, :last-child)'
const hasIcon = `:has(${svg}, ${loadingSvg})`

// ported from radix themes' base-button.css, with a pointer cursor and
// without the classic variant. hover styles only apply where hovering is
// possible, so they don't stick after a tap
const styles = stylex.create({
  main: {
    // a rounded end cuts into the corners, so the text beside one gets more
    // room: none until the radius is half the pill's, then up to the fifth of
    // it that a full pill takes (1 - pi / 4)
    '--button-edge':
      'calc(max(0px, min(var(--outer-radius), var(--button-height) / 2) - var(--button-height) / 4) * 0.4292 * var(--ui-smart-radius, 1))',
    // with an icon the padding is halfway between the text's usual distance
    // from the edge and the icon's: an icon is much closer to its edge, and
    // the full padding across from it looks lopsided. smartRadius off keeps
    // the usual padding
    '--button-padding-balanced':
      'calc(var(--button-padding) + var(--button-edge) + ((var(--button-height) - 1lh) / 4 - var(--button-padding) / 2 - var(--button-edge) / 4) * var(--ui-smart-radius, 1))',
    // an icon moves out of that padding to sit as far from the edge as from
    // the top and the bottom (theme.css applies it). in a rounded end it keeps
    // half of the text's extra room: dead centre suits a round glyph, but
    // leaves the corners of a square one against the curve. it moves out on
    // both of its sides, as it can't tell which edge it is at, and the gap
    // makes up for the side that faces the text
    '--smart-icon-edge':
      'calc(((var(--button-height) - 1lh) / 2 - var(--button-padding) - var(--button-edge) / 2) / 2 * var(--ui-smart-radius, 1))',
    // the spinner is fully opaque inside a disabled or loading button
    '--spinner-opacity': {
      [off]: '1',
    },
    // the focus ring, on a box laid over the element instead of an outline:
    // an outline is painted under anything inside that is its own layer, an
    // avatar for instance, and one against the edge would cover it. this is
    // painted last, in the same place. the variant
    // decides how far out it sits
    '::after': {
      borderRadius:
        'calc(var(--outer-radius) + var(--button-outline-offset, -1px) + 2px)',
      boxShadow: 'inset 0 0 0 2px var(--focus-8)',
      content: {
        ':focus-visible': '""',
        default: 'none',
      },
      inset: 'calc(var(--button-outline-offset, -1px) * -1 - 2px)',
      pointerEvents: 'none',
      position: 'absolute',
    },
    alignItems: 'center',
    backgroundColor: {
      [active]: 'var(--button-background-active)',
      [hover]: {
        '@media (hover: hover)': 'var(--button-background-hover)',
        default: null,
      },
      [off]: 'var(--button-background-disabled)',
      [open]: 'var(--button-background-hover)',
      default: 'var(--button-background)',
    },
    boxShadow: {
      [active]: 'var(--button-shadow-hover, var(--button-shadow, none))',
      [hover]: {
        '@media (hover: hover)':
          'var(--button-shadow-hover, var(--button-shadow, none))',
        default: null,
      },
      [off]: 'var(--button-shadow-disabled, none)',
      [open]: 'var(--button-shadow-hover, var(--button-shadow, none))',
      default: 'var(--button-shadow, none)',
    },
    color: {
      [off]: 'var(--gray-a8)',
      default: 'var(--button-color)',
    },
    cursor: {
      [off]: 'not-allowed',
      default: 'pointer',
    },
    display: 'inline-flex',
    flexShrink: 0,
    fontWeight: '500',
    gap: {
      [hasIcon]: 'calc(var(--button-gap) - var(--smart-icon-edge))',
      default: 'var(--button-gap)',
    },
    height: 'var(--button-height)',
    justifyContent: 'center',
    // forced colors mode drops the ring's shadow and shows this instead
    outline: {
      ':focus-visible': '2px solid transparent',
      default: 'none',
    },
    outlineOffset: 'var(--button-outline-offset, -1px)',
    paddingInline: {
      [hasIcon]: 'var(--button-padding-balanced)',
      default: 'calc(var(--button-padding) + var(--button-edge))',
    },
    position: 'relative',
    textAlign: 'center',
    userSelect: 'none',
    verticalAlign: 'top',
  },
  // there for screen readers only
  name: {
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    whiteSpace: 'nowrap',
    width: 1,
  },
})

// variants only set variables, the main style decides where they apply
const variants = stylex.create({
  ghost: {
    '--button-background': 'transparent',
    '--button-background-active': 'var(--accent-a4)',
    '--button-background-disabled': 'transparent',
    '--button-background-hover': 'var(--accent-a3)',
    '--button-color': 'var(--accent-a11)',
  },
  outline: {
    '--button-background': 'transparent',
    '--button-background-active': 'var(--accent-a3)',
    '--button-background-disabled': 'transparent',
    '--button-background-hover': 'var(--accent-a2)',
    '--button-color': 'var(--accent-a11)',
    '--button-shadow': 'inset 0 0 0 1px var(--accent-a8)',
    '--button-shadow-disabled': 'inset 0 0 0 1px var(--gray-a7)',
  },
  soft: {
    '--button-background': 'var(--accent-a3)',
    '--button-background-active': 'var(--accent-a5)',
    '--button-background-disabled': 'var(--gray-a3)',
    '--button-background-hover': 'var(--accent-a4)',
    '--button-color': 'var(--accent-a11)',
  },
  solid: {
    '--button-background': 'var(--accent-9)',
    '--button-background-active':
      'color-mix(in oklab, var(--accent-10), var(--accent-12) 12%)',
    '--button-background-disabled': 'var(--gray-a3)',
    '--button-background-hover': 'var(--accent-10)',
    '--button-color': 'var(--accent-contrast)',
    '--button-outline-offset': '2px',
  },
  surface: {
    '--button-background': 'var(--accent-surface)',
    '--button-background-active': 'var(--accent-a3)',
    '--button-background-disabled': 'var(--gray-a2)',
    '--button-background-hover': 'var(--accent-surface)',
    '--button-color': 'var(--accent-a11)',
    '--button-shadow': 'inset 0 0 0 1px var(--accent-a7)',
    '--button-shadow-disabled': 'inset 0 0 0 1px var(--gray-a6)',
    '--button-shadow-hover': 'inset 0 0 0 1px var(--accent-a8)',
  },
})

// what highContrast changes for each variant
const contrast = stylex.create({
  ghost: {
    '--button-color': 'var(--accent-12)',
  },
  outline: {
    '--button-color': 'var(--accent-12)',
    '--button-shadow':
      'inset 0 0 0 1px var(--accent-a7), inset 0 0 0 1px var(--gray-a11)',
  },
  soft: {
    '--button-color': 'var(--accent-12)',
  },
  solid: {
    '--button-background': 'var(--accent-12)',
    '--button-background-active':
      'color-mix(in oklab, var(--accent-12), var(--gray-1) 18%)',
    '--button-background-hover':
      'color-mix(in oklab, var(--accent-12), var(--gray-1) 10%)',
    '--button-color': 'var(--gray-1)',
  },
  surface: {
    '--button-color': 'var(--accent-12)',
  },
})

// in a surface Toolbar the radius is the toolbar's, less half its padding
const sizes = stylex.create({
  1: {
    '--button-gap': 'var(--ui-spacing)',
    '--button-height': 'calc(var(--ui-spacing) * 6)',
    '--button-padding': 'calc(var(--ui-spacing) * 2)',
    '--outer-radius': 'var(--toolbar-inner-radius, var(--ui-radius-sm))',
    borderRadius: 'var(--toolbar-inner-radius, var(--ui-radius-sm))',
    fontSize: 'var(--ui-text-xs)',
    lineHeight: 'var(--ui-text-xs--line-height)',
  },
  2: {
    '--button-gap': 'calc(var(--ui-spacing) * 2)',
    '--button-height': 'calc(var(--ui-spacing) * 8)',
    '--button-padding': 'calc(var(--ui-spacing) * 3)',
    '--outer-radius': 'var(--toolbar-inner-radius, var(--ui-radius-sm))',
    borderRadius: 'var(--toolbar-inner-radius, var(--ui-radius-sm))',
    fontSize: 'var(--ui-text-sm)',
    lineHeight: 'var(--ui-text-sm--line-height)',
  },
  3: {
    '--button-gap': 'calc(var(--ui-spacing) * 3)',
    '--button-height': 'calc(var(--ui-spacing) * 10)',
    '--button-padding': 'calc(var(--ui-spacing) * 4)',
    '--outer-radius': 'var(--toolbar-inner-radius, var(--ui-radius-md))',
    borderRadius: 'var(--toolbar-inner-radius, var(--ui-radius-md))',
    fontSize: 'var(--ui-text-base)',
    lineHeight: 'var(--ui-text-base--line-height)',
  },
  4: {
    '--button-gap': 'calc(var(--ui-spacing) * 3)',
    '--button-height': 'calc(var(--ui-spacing) * 12)',
    '--button-padding': 'calc(var(--ui-spacing) * 6)',
    '--outer-radius': 'var(--toolbar-inner-radius, var(--ui-radius-lg))',
    borderRadius: 'var(--toolbar-inner-radius, var(--ui-radius-lg))',
    fontSize: 'var(--ui-text-lg)',
    lineHeight: 'var(--ui-text-lg--line-height)',
  },
})
