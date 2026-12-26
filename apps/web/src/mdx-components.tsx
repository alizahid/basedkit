import {
  Accordion,
  AlertDialog,
  Autocomplete,
  Avatar,
  Badge,
  BaseProvider,
  Button,
  Callout,
  Card,
  Checkbox,
  CheckboxGroup,
  Combobox,
  CommandBar,
  DataList,
  Dialog,
  Drawer,
  Field,
  FileField,
  IconButton,
  Inset,
  Kbd,
  KbdGroup,
  Link,
  LoadingOverlay,
  Menu,
  NavigationMenu,
  NumberField,
  type NumberFieldProps,
  OTPField,
  Overlay,
  Popover,
  PreviewCard,
  Progress,
  Radio,
  RadioGroup,
  ScrollArea,
  SegmentedControl,
  Select,
  Separator,
  Skeleton,
  Slider,
  Slot,
  Spinner,
  Stepper,
  type StepperRootProps,
  Switch,
  Table,
  TabNav,
  Tabs,
  TagsField,
  TextArea,
  TextField,
  ToggleGroup,
  Toolbar,
  Tooltip,
} from 'basedkit'
import { DateField } from 'basedkit/date-field'
import { PhoneField } from 'basedkit/phone-field'
// biome-ignore lint/correctness/noUndeclaredDependencies: types-only module from @types/mdx
import { type MDXComponents } from 'mdx/types'

import { AsyncCombobox } from './components/demos/combobox-async'
import { CollapsedCombobox } from './components/demos/combobox-collapsed'
import { CommandBarDemo } from './components/demos/command-bar'
import { FocusableDemo } from './components/demos/focusable'
import { LoadingOverlayDemo } from './components/demos/loading-overlay'
import { NavigationMenuAnchorDemo } from './components/demos/navigation-menu-anchor'
import { PhoneFieldDemo } from './components/demos/phone-field'
import { CollapsedSelect } from './components/demos/select'
import { StepperDemo } from './components/demos/stepper'
import { ToastDemo } from './components/demos/toast'
import { ToastPromiseDemo } from './components/demos/toast-promise'
import { UseCopyDemo } from './components/demos/use-copy'
import { UseLocalStateDemo } from './components/demos/use-local-state'
import { Example } from './components/example'
import { Pre } from './components/pre'
import { Props } from './components/props'
import { Source } from './components/source'
import { Text, useText } from './components/text'

// these two have labels only screen readers hear. they are set here, in the
// page's language, to keep them out of every example's code
function LabelledNumberField(props: NumberFieldProps) {
  return (
    <NumberField
      aria-roledescription={useText('number-field.number-field')}
      decreaseLabel={useText('number-field.decrease')}
      increaseLabel={useText('number-field.increase')}
      {...props}
    />
  )
}

function LabelledStepper(props: StepperRootProps) {
  return (
    <Stepper.Root
      completedLabel={useText('stepper.completed-label')}
      {...props}
    />
  )
}

const components: MDXComponents = {
  AsyncCombobox,
  Avatar,
  Badge,
  BaseProvider,
  Button,
  Card,
  Checkbox,
  CollapsedCombobox,
  CollapsedSelect,
  CommandBarDemo,
  Example,
  Field,
  FileField,
  FocusableDemo,
  h1: (props) => (
    <div className="mb-4 flex flex-col items-start gap-2 md:flex-row md:justify-between">
      <h1 className="text-4xl font-bold text-(--accent-11)" {...props} />

      <Source>
        <Text id="common.view-as-markdown" />
      </Source>
    </div>
  ),
  h2: (props) => <h2 className="mt-10 mb-4 text-2xl font-bold" {...props} />,
  h3: (props) => <h3 className="mt-8 text-lg font-bold" {...props} />,
  IconButton,
  Inset,
  Kbd,
  KbdGroup,
  Link,
  LoadingOverlay,
  LoadingOverlayDemo,
  NavigationMenuAnchorDemo,
  NumberField: LabelledNumberField,
  OTPField,
  Overlay,
  PhoneField,
  PhoneFieldDemo,
  Props,
  pre: Pre,
  Radio,
  ScrollArea,
  Separator,
  Skeleton,
  Slider,
  Slot,
  Spinner,
  StepperDemo,
  Switch,
  TagsField,
  Text,
  ToastDemo,
  ToastPromiseDemo,
  Tooltip,
  UseCopyDemo,
  UseLocalStateDemo,
  // auto, so a list in another language than the page's reads its own way
  ul: (props) => (
    <ul
      className="mt-2 flex list-disc flex-col gap-1 ps-5"
      dir="auto"
      {...props}
    />
  ),
}

export function useMDXComponents(): MDXComponents {
  // nested components don't fit the MDXComponents index signature
  return {
    ...components,
    Accordion,
    AlertDialog: {
      Action: AlertDialog.Action,
      Cancel: AlertDialog.Cancel,
      Content: AlertDialog.Content,
      Description: AlertDialog.Description,
      Root: AlertDialog.Root,
      Title: AlertDialog.Title,
      Trigger: AlertDialog.Trigger,
    },
    Autocomplete,
    Callout,
    CheckboxGroup: {
      Item: CheckboxGroup.Item,
      Root: CheckboxGroup.Root,
    },
    Combobox,
    CommandBar: {
      Items: CommandBar.Items,
      Root: CommandBar.Root,
      Trigger: CommandBar.Trigger,
    },
    DataList,
    DateField,
    Dialog: {
      Close: Dialog.Close,
      Content: Dialog.Content,
      Description: Dialog.Description,
      Root: Dialog.Root,
      Title: Dialog.Title,
      Trigger: Dialog.Trigger,
    },
    Drawer: {
      Close: Drawer.Close,
      Content: Drawer.Content,
      Description: Drawer.Description,
      Root: Drawer.Root,
      Title: Drawer.Title,
      Trigger: Drawer.Trigger,
    },
    Menu,
    NavigationMenu: {
      Content: NavigationMenu.Content,
      Item: NavigationMenu.Item,
      Link: NavigationMenu.Link,
      List: NavigationMenu.List,
      Root: NavigationMenu.Root,
      Trigger: NavigationMenu.Trigger,
    },
    Popover,
    PreviewCard,
    Progress,
    RadioGroup: {
      Item: RadioGroup.Item,
      Root: RadioGroup.Root,
    },
    SegmentedControl,
    Select: {
      Content: Select.Content,
      Group: Select.Group,
      Item: Select.Item,
      Label: Select.Label,
      Root: Select.Root,
      Separator: Select.Separator,
      Trigger: Select.Trigger,
    },
    Stepper: {
      ...Stepper,
      Root: LabelledStepper,
    },
    Table,
    TabNav: {
      Link: TabNav.Link,
      Root: TabNav.Root,
    },
    Tabs,
    TextArea: {
      Root: TextArea.Root,
      Slot: TextArea.Slot,
    },
    TextField: {
      Root: TextField.Root,
      Slot: TextField.Slot,
    },
    ToggleGroup,
    Toolbar: {
      Button: Toolbar.Button,
      Group: Toolbar.Group,
      Input: Toolbar.Input,
      Link: Toolbar.Link,
      Root: Toolbar.Root,
      Separator: Toolbar.Separator,
    },
  } as unknown as MDXComponents
}
