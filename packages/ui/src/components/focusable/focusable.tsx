'use client'

import * as stylex from '@stylexjs/stylex'
import {
  type CSSProperties,
  type ReactElement,
  type Ref,
  useImperativeHandle,
  useRef,
} from 'react'

import { Slot } from '#components/slot/slot.js'
import { merge } from '#lib/stylex.js'

// what a ref to it holds
export type FocusableHandle = {
  focus: () => void
}

export type FocusableProps = {
  children: ReactElement
  className?: string
  ref?: Ref<FocusableHandle>
  style?: CSSProperties
}

// the first of these inside is the one that takes the focus. base ui's hidden
// inputs have a tabindex of -1
const control =
  ':is(a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]):not([tabindex="-1"], :disabled)'

// gives anything a focus() for a form library to call when a field fails its
// validation, for what has no control of its own to focus or shows nothing
// when it is: a group, a picker, a whole Field. it focuses the first control
// inside, with its ring, which scrolls it into view, and flashes a tint behind
// its child. the child is rendered as it is, like a Slot's, and has to pass on
// the props and ref it is given.
//
// the flash is css: focus() only sets `data-flashing`, and the end of the
// animation that times it takes it off again. the tint, the corners and the
// padding, which a negative margin makes up for, are plain styles for a
// className to change: `data-flashing:bg-(--red-a3) rounded-lg -m-4 p-4`
export function Focusable({ children, className, ref, style }: FocusableProps) {
  const node = useRef<HTMLElement>(null)

  useImperativeHandle(ref, () => ({
    focus() {
      const element = node.current

      const target = element?.matches(control)
        ? element
        : element?.querySelector<HTMLElement>(control)

      // a script's focus only gets a ring on a text input, unless it asks
      target?.focus({
        focusVisible: true,
      })

      element?.toggleAttribute('data-flashing', true)
    },
  }))

  return (
    <Slot
      onAnimationEnd={(event) => {
        // not the end of an animation inside
        if (event.target === event.currentTarget) {
          event.currentTarget.removeAttribute('data-flashing')
        }
      }}
      ref={node}
      {...merge(stylex.props(styles.main), className, style)}
    >
      {children}
    </Slot>
  )
}

const flashing = ':is([data-flashing])'

// changes nothing: it only times how long the tint stays
const hold = stylex.keyframes({
  to: {
    visibility: 'visible',
  },
})

// ours: radix themes has nothing like it
const styles = stylex.create({
  main: {
    animationDuration: '600ms',
    animationName: {
      [flashing]: hold,
      default: null,
    },
    backgroundColor: {
      [flashing]: 'var(--accent-a3)',
      default: null,
    },
    borderRadius: 'var(--ui-radius-md)',
    margin: 'calc(var(--ui-spacing) * -2)',
    padding: 'calc(var(--ui-spacing) * 2)',
    // in quickly, out slowly
    transitionDuration: {
      [flashing]: '150ms',
      default: '450ms',
    },
    transitionProperty: 'background-color',
  },
})
