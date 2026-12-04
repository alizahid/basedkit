'use client'

import {
  NavigationMenu as Component,
  type NavigationMenuTriggerProps as ComponentProps,
} from '@base-ui/react/navigation-menu'
import * as stylex from '@stylexjs/stylex'
import { type CSSProperties } from 'react'

import { CaretDownIcon, icon } from '#lib/icons.js'
import { merge } from '#lib/stylex.js'

import { navigation } from './styles.js'

export type NavigationMenuTriggerProps = Omit<
  ComponentProps,
  'className' | 'style'
> & {
  className?: string
  style?: CSSProperties
}

// opens its item's Content on hover, press or focus + enter. the chevron is
// included
export function Trigger({
  children,
  className,
  style,
  ...props
}: NavigationMenuTriggerProps) {
  return (
    <Component.Trigger
      {...props}
      {...merge(stylex.props(navigation.item, styles.main), className, style)}
    >
      {children}

      <Component.Icon {...stylex.props(styles.icon)}>
        <CaretDownIcon {...stylex.props(icon.small)} />
      </Component.Icon>
    </Component.Trigger>
  )
}

const styles = stylex.create({
  icon: {
    color: 'var(--navigation-muted)',
    flexShrink: 0,
    // as far from the end as from the top and the bottom: the item's block
    // padding and half a spacing unit, as the chevron is a step smaller than
    // a line of the text, less its inline padding. Content sets its own, for
    // its roomier rows
    marginInlineEnd:
      'var(--navigation-icon-edge, calc(var(--ui-spacing) * -1))',
    rotate: {
      ':is([data-popup-open])': 'var(--navigation-icon-open, 180deg)',
      default: 'var(--navigation-icon-rotate, 0deg)',
    },
    transitionDuration: '150ms',
    transitionProperty: {
      '@media (prefers-reduced-motion: reduce)': 'none',
      default: 'rotate',
    },
  },
  main: {
    whiteSpace: 'nowrap',
  },
})
