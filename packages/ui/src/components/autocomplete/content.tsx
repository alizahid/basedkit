'use client'

import {
  type AutocompleteListProps,
  type AutocompletePopupProps,
  type AutocompletePositionerProps,
  Autocomplete as Component,
} from '@base-ui/react/autocomplete'
import * as stylex from '@stylexjs/stylex'
import { type CSSProperties, type ReactNode, use } from 'react'

import { itemLabel } from '#components/combobox/utils.js'
import { type ColorToken } from '#lib/colors.js'
import { listbox, listboxSize, listboxVariants } from '#lib/listbox.js'
import { panel } from '#lib/panel.js'
import { SizeContext } from '#lib/size.js'
import { merge } from '#lib/stylex.js'
import { ThemeContext } from '#lib/theme.js'

import { Group } from './group.js'
import { Item } from './item.js'
import { Label } from './label.js'

export type AutocompleteContentProps = Omit<
  AutocompletePopupProps,
  'children'
> &
  Pick<AutocompletePositionerProps, 'align' | 'side' | 'sideOffset'> & {
    children?: AutocompleteListProps['children']
    className?: string
    color?: ColorToken | 'gray'
    empty?: ReactNode
    highContrast?: boolean
    status?: ReactNode
    style?: CSSProperties
    variant?: 'solid' | 'soft'
  }

// children are optional. left out, each of the root's `items` renders as an
// Item showing its label, which covers a plain list of strings or of
// { label } objects, and { label, items } renders as a labelled group. pass a function, (item) => <Autocomplete.Item />, for
// custom rows. `empty` is shown when nothing matches what was typed, and
// `status` whenever it is set ("Loading…"). `side`, `align` and `sideOffset`
// move the popup
export function Content({
  align,
  children = renderItem,
  className,
  color,
  empty,
  highContrast,
  side,
  sideOffset = 4,
  status,
  style,
  variant = 'solid',
  ...props
}: AutocompleteContentProps) {
  const size = use(SizeContext)
  const theme = use(ThemeContext)

  return (
    <Component.Portal>
      <Component.Positioner
        align={align}
        side={side}
        sideOffset={sideOffset}
        {...stylex.props(panel.positioner)}
      >
        {/* portaled out of the provider's element, so its colors are set again */}
        <Component.Popup
          data-accent={color ?? theme.accent}
          data-gray={theme.gray}
          {...props}
          {...merge(
            stylex.props(
              listbox.content,
              listboxVariants[variant],
              highContrast && variant === 'solid' && listbox.contrast,
              ...listboxSize(size),
              styles.content,
            ),
            className,
            style,
          )}
        >
          {status ? (
            <Component.Status {...stylex.props(listbox.empty)}>
              {status}
            </Component.Status>
          ) : null}

          {/* base ui keeps this mounted and only fills it when there are no
              matches, so the padding is on the inner element */}
          {empty ? (
            <Component.Empty>
              <div {...stylex.props(listbox.empty)}>{empty}</div>
            </Component.Empty>
          ) : null}

          <Component.List {...stylex.props(listbox.list, listbox.filtered)}>
            {children}
          </Component.List>
        </Component.Popup>
      </Component.Positioner>
    </Component.Portal>
  )
}

// keyed by index, as two items may share a label
function renderItem(item: unknown, index: number) {
  const label = itemLabel(item)

  // a group: { label, items }
  if (typeof item === 'object' && item !== null && 'items' in item) {
    return (
      <Group items={item.items as Array<unknown>} key={index}>
        <Label>{label}</Label>

        <Component.Collection>{renderItem}</Component.Collection>
      </Group>
    )
  }

  return (
    <Item key={index} value={item}>
      {label}
    </Item>
  )
}

const styles = stylex.create({
  // as wide as the input
  content: {
    maxWidth: 'var(--available-width)',
    width: 'var(--anchor-width)',
  },
})
