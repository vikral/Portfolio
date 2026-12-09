export async function copyTextToClipboard(text, clipboard = navigator.clipboard, doc = document) {
  if (clipboard && typeof clipboard.writeText === 'function') {
    try {
      await clipboard.writeText(text)
      return
    } catch {
      // Use the document fallback when clipboard permissions are unavailable.
    }
  }

  if (typeof doc.execCommand !== 'function') {
    throw new Error('Clipboard access is unavailable in this browser.')
  }

  const textarea = doc.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  doc.body.appendChild(textarea)
  textarea.select()

  try {
    if (!doc.execCommand('copy')) throw new Error('The browser could not copy this code.')
  } finally {
    textarea.remove()
  }
}
