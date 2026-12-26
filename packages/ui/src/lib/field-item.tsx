'use client'

import { Field } from '@base-ui/react/field'
import {
  type ComponentProps,
  cloneElement,
  createContext,
  type ReactElement,
  use,
} from 'react'

// whether there is a Field around, which sets it
export const FieldContext = createContext(false)

type Props = ComponentProps<'div'> & {
  render: ReactElement
}

// one option of a group, rendered as `render`. inside a Field it has to be an
// item of its own, or it would be named after the Field's label instead of
// its own, and clicking that label would pick the first option. base ui's
// Field.Item throws outside a Field, so there it is just the element
export function FieldItem({ render, ...props }: Props) {
  return use(FieldContext) ? (
    <Field.Item render={render} {...props} />
  ) : (
    cloneElement(render, props)
  )
}
