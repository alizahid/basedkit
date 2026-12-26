import { Combobox as Component } from '@base-ui/react/combobox'

import { Content } from './content.js'
import { Group } from './group.js'
import { Input } from './input.js'
import { Item } from './item.js'
import { Label } from './label.js'
import { Root } from './root.js'
import { Search } from './search.js'
import { Separator } from './separator.js'
import { Trigger } from './trigger.js'

export const Combobox = {
  // for custom rows inside a Group: (item) => <Combobox.Item />
  Collection: Component.Collection,
  Content,
  Group,
  Input,
  Item,
  Label,
  Root,
  Search,
  Separator,
  Trigger,
}

export type { ComboboxContentProps } from './content.js'
export type { ComboboxGroupProps } from './group.js'
export type { ComboboxInputProps } from './input.js'
export type { ComboboxItemProps } from './item.js'
export type { ComboboxLabelProps } from './label.js'
export type { ComboboxRootProps } from './root.js'
export type { ComboboxSearchProps } from './search.js'
export type { ComboboxSeparatorProps } from './separator.js'
export type { ComboboxTriggerProps } from './trigger.js'
