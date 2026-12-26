'use client'

import { Field, type FieldControlProps } from '@base-ui/react/field'
import { Popover as Component } from '@base-ui/react/popover'
import * as stylex from '@stylexjs/stylex'
import {
  type CSSProperties,
  type ComponentProps as ReactComponentProps,
  type ReactNode,
  useId,
  useRef,
  useState,
} from 'react'

import {
  Content,
  type PopoverContentProps,
} from '#components/popover/content.js'
import { type ColorToken } from '#lib/colors.js'
import { CaretDownIcon, CrossIcon, icon } from '#lib/icons.js'
import { input } from '#lib/input.js'
import { type RadiusToken, radii } from '#lib/radii.js'
import { smart } from '#lib/smart-radius.js'
import { merge } from '#lib/stylex.js'
import { trigger, triggerSizes, triggerVariants } from '#lib/trigger.js'

import {
  Calendar,
  type CalendarMode,
  format,
  key,
  same,
  type WeekStart,
} from './calendar.js'

export type DateFieldRange = {
  from: Date
  to: Date
}

type Single = {
  defaultValue?: Date | null
  mode?: 'single'
  onValueChange?: (value: Date | null) => void
  value?: Date | null
}

type Multiple = {
  defaultValue?: Array<Date>
  mode: 'multiple'
  onValueChange?: (value: Array<Date>) => void
  value?: Array<Date>
}

type Range = {
  defaultValue?: DateFieldRange | null
  mode: 'range'
  onValueChange?: (value: DateFieldRange | null) => void
  value?: DateFieldRange | null
}

export type DateFieldProps = Omit<
  ReactComponentProps<'button'>,
  'children' | 'className' | 'color' | 'defaultValue' | 'style' | 'value'
> &
  (Single | Multiple | Range) &
  Pick<PopoverContentProps, 'align' | 'side' | 'sideOffset'> & {
    className?: string
    clearable?: boolean
    clearLabel?: string
    closeLabel?: string
    color?: ColorToken | 'gray'
    icon?: ReactNode
    locale?: string
    max?: Date
    min?: Date
    name?: string
    nextLabel?: string
    placeholder?: ReactNode
    previousLabel?: string
    radius?: RadiusToken
    size?: '1' | '2' | '3'
    smartRadius?: boolean
    style?: CSSProperties
    variant?: 'ghost' | 'soft' | 'surface'
    weekStart?: WeekStart
  }

type Value = Array<Date> | Date | DateFieldRange | null | undefined

// a button that looks like a Select and opens a calendar. `mode` decides what
// is picked and what the value is: a Date for single (the default), an array
// of them for multiple, and { from, to } for a range. a single date and a
// finished range close the calendar; multiple stays open. with a `name`, the
// days are sent in a form as 2026-11-16, one entry each. `min` and `max`
// limit what can be picked, `locale` sets the language, the date format and
// the day the week starts on. `icon` goes before the value, a calendar for
// instance. `side`, `align` and `sideOffset` move the calendar. while the
// calendar is open it keeps the focus: tab goes round the
// month buttons and the days. with a value, a button beside it clears it,
// and so does escape, unless `clearable` is false. in a Field it takes the
// label, the description, the error and the disabled state, and its value there
// is the days as a form gets them, joined by commas. className and style go to
// the wrapper, which is what looks like the field; everything else goes to the
// button inside
export function DateField({
  align,
  className,
  clearable = true,
  clearLabel = 'Clear',
  closeLabel = 'Close',
  color,
  defaultValue,
  disabled,
  icon: glyph,
  locale = 'en',
  max,
  min,
  mode = 'single',
  name,
  nextLabel = 'Next month',
  onValueChange,
  placeholder,
  previousLabel = 'Previous month',
  radius,
  side,
  sideOffset,
  size = '2',
  smartRadius,
  style,
  value,
  variant = 'surface',
  weekStart,
  ...props
}: DateFieldProps) {
  const field = useRef<HTMLDivElement>(null)
  const popup = useRef<HTMLDivElement>(null)

  const id = useId()

  const [open, setOpen] = useState(false)

  const [inner, setInner] = useState(() => list(defaultValue))

  // the start of a range whose end hasn't been picked yet
  const [pending, setPending] = useState<Date | null>(null)

  const selected = value === undefined ? inner : list(value)

  function commit(next: Array<Date>) {
    if (value === undefined) {
      setInner(next)
    }

    // the callback's type follows `mode`, which typescript can't see here
    const report = onValueChange as ((value: Value) => void) | undefined

    report?.(shape(mode, next))
  }

  function onSelect(date: Date) {
    if (mode === 'single') {
      commit([date])

      setOpen(false)

      return
    }

    if (mode === 'multiple') {
      commit(
        selected.some((item) => same(item, date))
          ? selected.filter((item) => !same(item, date))
          : [...selected, date].sort((a, b) => a.getTime() - b.getTime()),
      )

      return
    }

    if (!pending) {
      setPending(date)

      return
    }

    commit([pending, date].sort((a, b) => a.getTime() - b.getTime()))

    setPending(null)

    setOpen(false)
  }

  const label = text(mode, selected, locale)

  // Field.Control is typed for an input; here it renders a button
  const control = props as unknown as FieldControlProps

  return (
    <Component.Root
      // tab stays inside the calendar while it is open, going round its
      // month buttons and the days, instead of leaving and closing it
      modal="trap-focus"
      onOpenChange={(next) => {
        setOpen(next)

        // an unfinished range is dropped when the calendar closes
        if (!next) {
          setPending(null)
        }
      }}
      open={open}
    >
      <Field.Control
        {...control}
        disabled={disabled}
        name={name}
        onBlur={(event) => {
          control.onBlur?.(event)

          // focus went to the calendar, which gives it back when it closes:
          // the field hasn't been left yet
          if (open) {
            event.preventBaseUIHandler()
          }
        }}
        // escape clears the value, as in a combobox: by then the calendar is
        // shut, as it keeps the focus while open. the event stops here, so a
        // dialog around the field stays open
        onKeyDown={(event) => {
          control.onKeyDown?.(event)

          if (event.key === 'Escape' && clearable && label) {
            event.stopPropagation()

            commit([])
          }
        }}
        render={(
          { name: sent, ...button }: ReactComponentProps<'button'>,
          state,
        ) => (
          <>
            {/* a button can't hold another button, so the field is a wrapper
                with the trigger and the clear button side by side. it carries
                the trigger's states itself, for the shared trigger styles */}
            <div
              data-accent={color}
              data-disabled={state.disabled ? '' : undefined}
              data-invalid={state.valid === false ? '' : undefined}
              data-placeholder={label ? undefined : ''}
              data-popup-open={open ? '' : undefined}
              ref={field}
              {...merge(
                stylex.props(
                  trigger.trigger,
                  triggerVariants[variant],
                  triggerSizes[size],
                  radius && radii[radius],
                  smart(smartRadius),
                ),
                className,
                style,
              )}
            >
              <Component.Trigger
                {...button}
                // a label takes the place of what is in the button, so the
                // date is added to it
                aria-labelledby={
                  button['aria-labelledby'] &&
                  `${button['aria-labelledby']} ${id}`
                }
                {...stylex.props(styles.trigger)}
              >
                {glyph ? (
                  <span {...stylex.props(trigger.icon, styles.icon)}>
                    {glyph}
                  </span>
                ) : null}

                {/* a date is formatted in the reader's time zone, which the
                    server may not share */}
                <span
                  id={id}
                  suppressHydrationWarning
                  {...stylex.props(trigger.value, styles.value)}
                >
                  {label || placeholder}
                </span>
              </Component.Trigger>

              {clearable && label && !state.disabled ? (
                // for the pointer: out of the tab order, as it has no focus
                // ring of its own. the keyboard has escape
                <button
                  aria-label={clearLabel}
                  onClick={() => {
                    commit([])

                    // the button is about to go, and would take the focus
                    // with it
                    field.current?.querySelector('button')?.focus()
                  }}
                  tabIndex={-1}
                  type="button"
                  {...stylex.props(input.action, trigger.icon, styles.clear)}
                >
                  <CrossIcon {...stylex.props(icon.small)} />
                </button>
              ) : null}

              <CaretDownIcon
                {...stylex.props(
                  icon.small,
                  trigger.icon,
                  trigger.chevron,
                  styles.chevron,
                )}
              />
            </div>

            {sent
              ? selected.map((date) => (
                  <input
                    key={key(date)}
                    name={sent}
                    type="hidden"
                    value={key(date)}
                  />
                ))
              : null}
          </>
        )}
        value={selected.map(key).join(',')}
      />

      {/* focus starts on a day, the picked one or today, so the arrow keys
          work straight away */}
      <Content
        align={align}
        anchor={field}
        className={stylex.props(styles.popup).className}
        initialFocus={() =>
          popup.current?.querySelector<HTMLElement>(
            '[data-date][tabindex="0"]',
          ) ?? null
        }
        ref={popup}
        side={side}
        sideOffset={sideOffset}
        size="1"
      >
        <Calendar
          locale={locale}
          max={max}
          min={min}
          mode={mode}
          nextLabel={nextLabel}
          onSelect={onSelect}
          previousLabel={previousLabel}
          selected={pending ? [pending] : selected}
          weekStart={weekStart}
        />

        {/* with focus trapped, a screen reader on a touch screen needs a way
            out. it is not shown and not in the tab order; escape and a click
            outside close the calendar for everyone else */}
        <Component.Close
          aria-label={closeLabel}
          tabIndex={-1}
          {...stylex.props(styles.close)}
        />
      </Content>
    </Component.Root>
  )
}

const styles = stylex.create({
  // its opacity lifts it above the trigger's hit area, so clicks go through
  chevron: {
    pointerEvents: 'none',
  },
  // above the trigger's stretched hit area
  clear: {
    position: 'relative',
  },
  // there for screen readers only
  close: {
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    whiteSpace: 'nowrap',
    width: 1,
  },
  // as tall as the line of text beside it, like the library's own icons. an
  // svg moves in to sit as far from the field's edge as from its top and
  // bottom. as in Button, it keeps half of the room a rounded end takes
  icon: {
    '--date-field-icon-edge':
      'calc(((var(--trigger-height) - 1lh) / 2 - var(--trigger-padding) + max(0px, min(var(--outer-radius), var(--trigger-height) / 2) - var(--trigger-height) / 4) * 0.2146) * var(--ui-smart-radius, 1))',
    display: 'flex',
    height: '1lh',
    marginInlineStart: {
      ':has(> svg)': 'var(--date-field-icon-edge)',
      default: null,
    },
  },
  // as wide as the calendar, not as the field
  popup: {
    '--panel-min-width': '0px',
  },
  // the whole field opens the calendar: the button's hit area covers the
  // wrapper, chevron included
  trigger: {
    '::after': {
      content: '',
      inset: 0,
      position: 'absolute',
    },
    alignItems: 'center',
    cursor: 'inherit',
    display: 'flex',
    flexGrow: 1,
    gap: 'inherit',
    minWidth: 0,
    outline: 'none',
    textAlign: 'start',
  },
  // takes the room between the icon and the chevron, so the value starts
  // right after the icon instead of sitting in the middle
  value: {
    flexGrow: 1,
  },
})

// any of the three value shapes as a list of days
function list(value: Value): Array<Date> {
  if (!value) {
    return []
  }

  if (value instanceof Date) {
    return [value]
  }

  return Array.isArray(value) ? value : [value.from, value.to]
}

// and back, into the shape the mode reports
function shape(mode: CalendarMode, dates: Array<Date>): Value {
  if (mode === 'multiple') {
    return dates
  }

  const [from, to] = dates

  if (mode === 'single') {
    return from ?? null
  }

  return from && to
    ? {
        from,
        to,
      }
    : null
}

// what the button shows: the date, the dates as a list, or the range, each
// the way the locale writes them
function text(mode: CalendarMode, dates: Array<Date>, locale: string) {
  const formatter = format(locale, {
    dateStyle: 'medium',
  })

  const [from, to] = dates

  if (mode === 'range') {
    return from && to ? formatter.formatRange(from, to) : ''
  }

  return new Intl.ListFormat(locale, {
    style: 'short',
    type: 'unit',
  }).format(dates.map((date) => formatter.format(date)))
}
