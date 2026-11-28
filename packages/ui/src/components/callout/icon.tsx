import * as stylex from '@stylexjs/stylex'
import { type ComponentProps } from 'react'

import { merge } from '#lib/stylex.js'

export type CalloutIconProps = ComponentProps<'div'>

// a line of the text square, so the icon lines up with the first line and is
// as far from the side as from the top. an icon sized in em fills it: the
// font size is the callout's line height, so 1em is a line of its text
export function Icon({ className, style, ...props }: CalloutIconProps) {
  return (
    <div
      data-callout-icon=""
      {...props}
      {...merge(stylex.props(styles.main), className, style)}
    />
  )
}

const styles = stylex.create({
  main: {
    alignItems: 'center',
    display: 'flex',
    fontSize: '1lh',
    gridColumnStart: -2,
    height: '1em',
    justifyContent: 'center',
    lineHeight: 1,
    width: '1em',
  },
})
