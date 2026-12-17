import * as stylex from '@stylexjs/stylex'

// a component's own `smartRadius`, over the provider's. the switch is a
// variable, 1 or 0, that the spacing is multiplied by, so it follows the
// cascade and needs no context
const styles = stylex.create({
  off: {
    '--ui-smart-radius': '0',
  },
  on: {
    '--ui-smart-radius': '1',
  },
})

export function smart(value?: boolean) {
  if (value === undefined) {
    return
  }

  return value ? styles.on : styles.off
}
