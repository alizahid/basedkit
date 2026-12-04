'use client'

import {
  type ComboboxValueProps,
  Combobox as Component,
  type ComboboxTriggerProps as ComponentTriggerProps,
} from '@base-ui/react/combobox'
import * as stylex from '@stylexjs/stylex'
import { type CSSProperties, type ReactNode, use } from 'react'

import { type ColorToken } from '#lib/colors.js'
import { ChevronDownIcon, CrossIcon, icon } from '#lib/icons.js'
import { input } from '#lib/input.js'
import { type RadiusToken, radii } from '#lib/radii.js'
import { SizeContext } from '#lib/size.js'
import { merge } from '#lib/stylex.js'
import { trigger, triggerSizes, triggerVariants } from '#lib/trigger.js'

export type ComboboxTriggerProps = Omit<ComponentTriggerProps, 'children'> & {
  children?: ComboboxValueProps['children']
  className?: string
  clearable?: boolean
  clearLabel?: string
  color?: ColorToken | 'gray'
  placeholder?: ReactNode
  radius?: RadiusToken
  style?: CSSProperties
  variant?: 'surface' | 'soft' | 'ghost'
}

// a button that looks like Select.Trigger, for a combobox whose search input
// lives inside the popup: use this in place of Combobox.Input, and pass
// Combobox.Search to the content's `search`. a picked value can be cleared
// with the cross, or with escape while the popup is shut, unless `clearable`
// is false: for a picker that always has a value
export function Trigger({
  children,
  className,
  clearable = true,
  clearLabel = 'Clear',
  color,
  placeholder,
  radius,
  style,
  variant = 'surface',
  ...props
}: ComboboxTriggerProps) {
  const size = use(SizeContext)

  return (
    <Component.Trigger
      data-accent={color}
      {...props}
      onKeyDown={(event) => {
        props.onKeyDown?.(event)

        // the cross is only there while there is a value. the event stops
        // here, so a dialog around the trigger stays open
        const clear =
          event.key === 'Escape' &&
          event.currentTarget.getAttribute('aria-expanded') !== 'true' &&
          event.currentTarget.querySelector<HTMLElement>('[data-clear]')

        if (clear) {
          event.stopPropagation()

          clear.click()
        }
      }}
      {...merge(
        stylex.props(
          trigger.trigger,
          triggerVariants[variant],
          triggerSizes[size],
          radius && radii[radius],
        ),
        className,
        style,
      )}
    >
      <span {...stylex.props(trigger.value, styles.value)}>
        <Component.Value placeholder={placeholder}>{children}</Component.Value>
      </span>

      {/* a button can't hold another button, so this is a span. it is for the
          pointer, and keeps its presses from opening the popup. base ui only
          renders it while there is something to clear */}
      {clearable ? (
        <Component.Clear
          aria-label={clearLabel}
          data-clear=""
          nativeButton={false}
          onClick={(event) => {
            event.stopPropagation()
          }}
          onMouseDown={(event) => {
            event.stopPropagation()
          }}
          render={<span />}
          {...stylex.props(input.action, trigger.icon)}
        >
          <CrossIcon {...stylex.props(icon.small)} />
        </Component.Clear>
      ) : null}

      <Component.Icon
        render={<ChevronDownIcon />}
        {...stylex.props(icon.small, trigger.icon, trigger.chevron)}
      />
    </Component.Trigger>
  )
}

const styles = stylex.create({
  // takes the room before the cross, so it sits by the chevron instead of in
  // the middle
  value: {
    flexGrow: 1,
  },
})
