import React, { useEffect, useState } from 'react'
import { copyTextToClipboard } from '../utils/clipboard.js'

export default function BlogShare({ title, url }) {
  const [canShare, setCanShare] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [showLink, setShowLink] = useState(false)
  const xParams = new URLSearchParams({ text: title, url })
  const linkedInParams = new URLSearchParams({ url })

  useEffect(() => {
    setCanShare(typeof navigator.share === 'function')
  }, [])

  async function copyLink(instagram = false) {
    setFeedback('')
    try {
      await copyTextToClipboard(url)
      setShowLink(false)
      setFeedback(instagram
        ? 'Link copied. Paste it into an Instagram message or add it with the Link sticker in a Story.'
        : 'Link copied.')
    } catch {
      setShowLink(true)
      setFeedback(instagram
        ? 'Copy the link below and paste it into an Instagram message or Story Link sticker.'
        : 'Select and copy the article link below.')
    }
  }

  async function share() {
    setFeedback('')
    try {
      await navigator.share({ title, url })
    } catch (error) {
      if (error.name !== 'AbortError') {
        setFeedback('Sharing is unavailable. Try Copy link.')
      }
    }
  }

  return (
    <section className="blog-share" aria-labelledby="blog-share-heading">
      <h2 id="blog-share-heading">Share this article</h2>
      <div className="blog-share-actions">
        <a href={`https://x.com/intent/tweet?${xParams}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">X</a>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?${linkedInParams}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">LinkedIn</a>
        <button type="button" onClick={() => copyLink(true)} aria-label="Copy link for Instagram">Instagram</button>
        <button type="button" onClick={() => copyLink()}>Copy link</button>
        {canShare && <button type="button" onClick={share}>More apps</button>}
      </div>
      <p role="status">{feedback}</p>
      {showLink && <input aria-label="Article link" value={url} readOnly onFocus={(event) => event.currentTarget.select()} />}
    </section>
  )
}
