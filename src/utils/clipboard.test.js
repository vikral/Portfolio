import { describe, expect, it, vi } from 'vitest'
import { copyTextToClipboard } from './clipboard.js'

function createDocument(execCommandResult = true) {
  const doc = document.implementation.createHTMLDocument('')
  doc.execCommand = vi.fn(() => execCommandResult)
  return doc
}

describe('copyTextToClipboard', () => {
  it('uses the browser clipboard when permission is available', async () => {
    const clipboard = { writeText: vi.fn().mockResolvedValue(undefined) }
    const doc = createDocument()

    await copyTextToClipboard('sample code', clipboard, doc)

    expect(clipboard.writeText).toHaveBeenCalledWith('sample code')
    expect(doc.execCommand).not.toHaveBeenCalled()
  })

  it('falls back to a temporary textarea when clipboard permission rejects', async () => {
    const clipboard = { writeText: vi.fn().mockRejectedValue(new Error('permission denied')) }
    const doc = createDocument()

    await copyTextToClipboard('<tag> & code', clipboard, doc)

    expect(doc.execCommand).toHaveBeenCalledWith('copy')
    expect(doc.body.querySelector('textarea')).toBeNull()
  })

  it('reports failure and still cleans up the fallback textarea', async () => {
    const doc = createDocument(false)

    await expect(copyTextToClipboard('sample code', null, doc)).rejects.toThrow('could not copy')
    expect(doc.body.querySelector('textarea')).toBeNull()
  })

  it('reports unsupported copy when no clipboard API or document fallback exists', async () => {
    const doc = document.implementation.createHTMLDocument('')

    await expect(copyTextToClipboard('sample code', null, doc)).rejects.toThrow('unavailable')
  })
})
