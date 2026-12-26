'use client'

import { DirectionProvider } from '@base-ui/react/direction-provider'
import * as stylex from '@stylexjs/stylex'
import { type ReactNode } from 'react'

import { type ColorToken, type GrayToken, getGray } from '#lib/colors.js'
import { merge } from '#lib/stylex.js'
import { ThemeContext } from '#lib/theme.js'

export type BaseProviderProps = {
  accent?: ColorToken
  children: ReactNode
  className?: string
  direction?: 'ltr' | 'rtl'
  gray?: GrayToken
  // the background of cards: see-through with a blur, or opaque
  panelBackground?: 'solid' | 'translucent'
  // scales every component's corners, as radix themes' `radius` does
  radius?: 'none' | 'small' | 'medium' | 'large'
  // spaces icons and text for the corners of a rounded end, in Button, Badge
  // and fields. each takes its own `smartRadius` too, which wins
  smartRadius?: boolean
}

export function BaseProvider({
  accent = 'blue',
  children,
  className,
  direction = 'ltr',
  gray = getGray(accent),
  panelBackground = 'solid',
  radius = 'medium',
  smartRadius = true,
}: BaseProviderProps) {
  return (
    <ThemeContext
      value={{
        accent,
        gray,
      }}
    >
      {/* base ui can't read the page's `dir`, so it has to be told: this is
          what makes submenus open towards the left in rtl, and arrow keys
          follow */}
      <DirectionProvider direction={direction}>
        <div
          data-accent={accent}
          data-gray={gray}
          data-panel-background={panelBackground}
          data-radius={radius}
          data-smart-radius={smartRadius}
          {...merge(stylex.props(styles.main), className)}
        >
          {children}
        </div>
      </DirectionProvider>
    </ThemeContext>
  )
}

const styles = stylex.create({
  // keeps the page's own z-indexes, a sticky header's for instance, under
  // the popups portaled out of here
  main: {
    isolation: 'isolate',
  },
})
