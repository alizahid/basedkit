import * as stylex from '@stylexjs/stylex'
import { type ComponentProps } from 'react'

import { merge } from '#lib/stylex.js'

export type InlineIconProps = ComponentProps<'span'>

// an icon beside the text of a Button or a Badge, placed by their geometry
// instead of a hand-picked padding class. the box is a line of the text tall
// and as wide, and an icon sized in em fills it. at the edge of its parent it
// sits as far from the side as from the top and the bottom, which is what
// reads as centred in a rounded end.
//
// it can't tell which edge it is at: the text beside it is not an element, so
// css sees an icon as the first and the last child at once. so it moves out
// by `--inline-icon-edge` on both of its sides, and the parent, which sees it
// through `data-inline-icon`, widens its gap to make up for the side that
// faces the text. a parent that knows its own side, a TextField.Slot, sets
// `--inline-icon-start` and `--inline-icon-end` instead. anywhere else all
// three are nothing, and it is only the box
export function InlineIcon({ className, style, ...props }: InlineIconProps) {
  return (
    <span
      aria-hidden="true"
      data-inline-icon=""
      {...props}
      {...merge(stylex.props(styles.main), className, style)}
    />
  )
}

const styles = stylex.create({
  // the font size is the parent's line height, so 1em is a line of its text
  main: {
    alignItems: 'center',
    display: 'inline-flex',
    flexShrink: 0,
    fontSize: '1lh',
    height: '1em',
    justifyContent: 'center',
    lineHeight: 1,
    marginInlineEnd: 'var(--inline-icon-end, var(--inline-icon-edge, 0px))',
    marginInlineStart: 'var(--inline-icon-start, var(--inline-icon-edge, 0px))',
    width: '1em',
  },
})
