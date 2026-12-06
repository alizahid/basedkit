import {
  ToggleGroup as Component,
  type ToggleGroupProps as ComponentProps,
} from '@base-ui/react/toggle-group'
import * as stylex from '@stylexjs/stylex'
import { type CSSProperties } from 'react'

import { type ColorToken } from '#lib/colors.js'
import { type RadiusToken, radii } from '#lib/radii.js'
import { merge } from '#lib/stylex.js'

export type ToggleGroupRootProps = Omit<
  ComponentProps<string>,
  'className' | 'color' | 'style'
> & {
  className?: string
  color?: ColorToken | 'gray'
  highContrast?: boolean
  radius?: RadiusToken
  size?: '1' | '2' | '3'
  style?: CSSProperties
  variant?: 'soft' | 'solid'
}

// one item pressed at a time, or any number with `multiple`. one stop in the
// tab order: arrow keys move between the items. radix themes has no toggle
// group: the box is NumberField's, the items its step buttons, joined with no
// gap. the variant is how a pressed item fills
export function Root({
  className,
  color,
  highContrast,
  radius,
  size = '2',
  style,
  variant = 'soft',
  ...props
}: ToggleGroupRootProps) {
  return (
    <Component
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

const disabled = ':is([data-disabled])'

// the items read these variables, so they need no props of their own
const styles = stylex.create({
  main: {
    '--toggle-group-border-width': '1px',
    '--toggle-group-color': 'var(--gray-a11)',
    backgroundColor: 'var(--surface)',
    boxShadow: {
      [disabled]: 'inset 0 0 0 1px var(--gray-a6)',
      default: 'inset 0 0 0 1px var(--gray-a7)',
    },
    display: 'inline-flex',
    flexDirection: {
      ':is([data-orientation="vertical"])': 'column',
      default: null,
    },
    padding: 'var(--toggle-group-border-width)',
    verticalAlign: 'top',
  },
})

// variants only set variables, the item decides where they apply
const variants = stylex.create({
  soft: {
    '--toggle-group-pressed-background': 'var(--accent-a4)',
    '--toggle-group-pressed-background-hover': 'var(--accent-a5)',
    '--toggle-group-pressed-color': 'var(--accent-a11)',
  },
  solid: {
    '--toggle-group-pressed-background': 'var(--accent-9)',
    '--toggle-group-pressed-background-hover': 'var(--accent-10)',
    '--toggle-group-pressed-color': 'var(--accent-contrast)',
  },
})

// what highContrast changes for each variant, as in Button
const contrast = stylex.create({
  soft: {
    '--toggle-group-color': 'var(--gray-12)',
    '--toggle-group-pressed-color': 'var(--accent-12)',
  },
  solid: {
    '--toggle-group-color': 'var(--gray-12)',
    '--toggle-group-pressed-background': 'var(--accent-12)',
    '--toggle-group-pressed-background-hover':
      'color-mix(in oklab, var(--accent-12), var(--gray-1) 10%)',
    '--toggle-group-pressed-color': 'var(--gray-1)',
  },
})

// Button's sizes 1 to 3
const sizes = stylex.create({
  1: {
    '--outer-radius': 'var(--ui-radius-sm)',
    '--toggle-group-gap': 'var(--ui-spacing)',
    '--toggle-group-height': 'calc(var(--ui-spacing) * 6)',
    '--toggle-group-padding': 'calc(var(--ui-spacing) * 2)',
    borderRadius: 'var(--ui-radius-sm)',
    fontSize: 'var(--ui-text-xs)',
    lineHeight: 'var(--ui-text-xs--line-height)',
  },
  2: {
    '--outer-radius': 'var(--ui-radius-sm)',
    '--toggle-group-gap': 'calc(var(--ui-spacing) * 2)',
    '--toggle-group-height': 'calc(var(--ui-spacing) * 8)',
    '--toggle-group-padding': 'calc(var(--ui-spacing) * 3)',
    borderRadius: 'var(--ui-radius-sm)',
    fontSize: 'var(--ui-text-sm)',
    lineHeight: 'var(--ui-text-sm--line-height)',
  },
  3: {
    '--outer-radius': 'var(--ui-radius-md)',
    '--toggle-group-gap': 'calc(var(--ui-spacing) * 3)',
    '--toggle-group-height': 'calc(var(--ui-spacing) * 10)',
    '--toggle-group-padding': 'calc(var(--ui-spacing) * 4)',
    borderRadius: 'var(--ui-radius-md)',
    fontSize: 'var(--ui-text-base)',
    lineHeight: 'var(--ui-text-base--line-height)',
  },
})
