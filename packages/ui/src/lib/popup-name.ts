// a ref for a popup that is a dialog, which needs a name: it takes the one of
// the trigger that opened it, which points at it with aria-controls. a label
// of its own comes first, and a popup that isn't a dialog gets none
export function popupName(popup: HTMLElement | null) {
  if (
    popup?.getAttribute('role') !== 'dialog' ||
    popup.hasAttribute('aria-label') ||
    popup.hasAttribute('aria-labelledby')
  ) {
    return
  }

  const trigger = document.querySelector(
    `[aria-controls="${CSS.escape(popup.id)}"]`,
  )

  // in a Field the trigger has a label, which isn't followed from here
  const name = trigger?.getAttribute('aria-labelledby') ?? trigger?.id

  if (name) {
    popup.setAttribute('aria-labelledby', name)
  }
}
