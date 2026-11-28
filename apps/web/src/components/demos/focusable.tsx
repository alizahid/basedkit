'use client'

import {
  Button,
  Field,
  Focusable,
  type FocusableHandle,
  type FocusableProps,
  RadioGroup,
} from 'basedkit'
import { useRef } from 'react'

type Props = Pick<FocusableProps, 'className'> & {
  focus: string
  items: Record<string, string>
  label: string
}

// a RadioGroup that a button focuses, as a form library does with the first
// field that fails: a group has no control of its own to focus. the ref is
// why this is a client component
export function FocusableDemo({ className, focus, items, label }: Props) {
  const ref = useRef<FocusableHandle | null>(null)

  return (
    <div className="flex w-64 flex-col gap-6">
      <Focusable className={className} ref={ref}>
        <Field label={label}>
          <RadioGroup.Root>
            {Object.entries(items).map(([value, item]) => (
              <RadioGroup.Item key={value} value={value}>
                {item}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </Field>
      </Focusable>

      <Button
        onClick={() => {
          ref.current?.focus()
        }}
        variant="soft"
      >
        {focus}
      </Button>
    </div>
  )
}
