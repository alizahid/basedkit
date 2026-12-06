import {
  Toggle as Component,
  type ToggleProps as ComponentProps,
} from '@base-ui/react/toggle'
import * as stylex from '@stylexjs/stylex'
import { type CSSProperties } from 'react'

import { merge } from '#lib/stylex.js'

export type ToggleGroupItemProps = Omit<
  ComponentProps<string>,
  'className' | 'style'
> & {
  className?: string
  style?: CSSProperties
}

// one button in the group. its look comes from the Root
export function Item({ className, style, ...props }: ToggleGroupItemProps) {
  return (
    <Component
      {...props}
      {...merge(stylex.props(styles.main), className, style)}
    />
  )
}

// an item made square, for an icon alone. give it an aria-label
export function IconItem({ className, style, ...props }: ToggleGroupItemProps) {
  return (
    <Component
      {...props}
      {...merge(stylex.props(styles.main, styles.icon), className, style)}
    />
  )
}

// where the item meets the group's border: every side across the group, and
// the outer side of the first and the last item
const row = '[data-orientation="horizontal"] > *'
const column = '[data-orientation="vertical"] > *'
const blockStart = `:is(${row}, ${column}:first-child)`
const blockEnd = `:is(${row}, ${column}:last-child)`
const inlineStart = `:is(${column}, ${row}:first-child)`
const inlineEnd = `:is(${column}, ${row}:last-child)`

// stylex doesn't order these against each other, so they must not overlap
const off = ':is([data-disabled])'
const offPressed = ':is([data-disabled][data-pressed])'
const pressed = ':is([data-pressed]:not([data-disabled], :hover))'
const pressedHover = ':is([data-pressed]:hover:not([data-disabled]))'
const hover = ':is(:hover:not([data-pressed], [data-disabled], :active))'
const active = ':is(:active:not([data-pressed], [data-disabled]))'
const on = ':is([data-pressed]:not([data-disabled]))'

const border = 'var(--toggle-group-border-width)'
const pull = 'calc(var(--toggle-group-border-width) * -1)'

// as NumberField's step buttons: the item reaches under the group's border
// and takes its corners, with a transparent border of the same width that its
// fill stops at. that puts the fill's corners exactly on the inside of the
// group's border
const styles = stylex.create({
  // as wide as it is tall, borders included as they are in the height
  icon: {
    paddingInline: 0,
    width: 'var(--toggle-group-height)',
  },
  main: {
    alignItems: 'center',
    backgroundClip: 'padding-box',
    backgroundColor: {
      [active]: 'var(--gray-a4)',
      [hover]: {
        '@media (hover: hover)': 'var(--gray-a3)',
        default: null,
      },
      [offPressed]: 'var(--gray-a3)',
      [pressed]: 'var(--toggle-group-pressed-background)',
      [pressedHover]: 'var(--toggle-group-pressed-background-hover)',
      default: null,
    },
    borderBlockEndWidth: {
      [blockEnd]: border,
      default: 0,
    },
    borderBlockStartWidth: {
      [blockStart]: border,
      default: 0,
    },
    borderColor: 'transparent',
    // the group's corners on the outer ends, and all round with the focus
    // ring
    borderEndEndRadius: {
      ':is(:last-child, :focus-visible)': 'inherit',
      default: 0,
    },
    borderEndStartRadius: {
      [`:is(${row}:first-child, ${column}:last-child, :focus-visible)`]:
        'inherit',
      default: 0,
    },
    borderInlineEndWidth: {
      [inlineEnd]: border,
      default: 0,
    },
    borderInlineStartWidth: {
      [inlineStart]: border,
      default: 0,
    },
    borderStartEndRadius: {
      [`:is(${row}:last-child, ${column}:first-child, :focus-visible)`]:
        'inherit',
      default: 0,
    },
    borderStartStartRadius: {
      ':is(:first-child, :focus-visible)': 'inherit',
      default: 0,
    },
    borderStyle: 'solid',
    color: {
      [off]: 'var(--gray-a8)',
      [on]: 'var(--toggle-group-pressed-color)',
      default: 'var(--toggle-group-color)',
    },
    cursor: {
      [off]: 'not-allowed',
      default: 'pointer',
    },
    display: 'flex',
    flexShrink: 0,
    fontWeight: '500',
    gap: 'var(--toggle-group-gap)',
    height: 'var(--toggle-group-height)',
    justifyContent: 'center',
    marginBlockEnd: {
      [blockEnd]: pull,
      default: 0,
    },
    marginBlockStart: {
      [blockStart]: pull,
      default: 0,
    },
    marginInlineEnd: {
      [inlineEnd]: pull,
      default: 0,
    },
    marginInlineStart: {
      [inlineStart]: pull,
      default: 0,
    },
    minWidth: 'var(--toggle-group-height)',
    outline: {
      ':focus-visible': '2px solid var(--focus-8)',
      default: 'none',
    },
    outlineOffset: -1,
    paddingInline: 'var(--toggle-group-padding)',
    userSelect: 'none',
    whiteSpace: 'nowrap',
  },
})
