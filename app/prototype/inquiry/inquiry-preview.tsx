'use client'

import { useState } from 'react'

export function InquiryPreview({ apartmentTitle }: { apartmentTitle?: string }) {
  const [message, setMessage] = useState('')
  const [preview, setPreview] = useState('')
  const trimmed = message.trim()

  return (
    <div className="editorial-card inquiry-panel">
      <div className="field">
        <label htmlFor="sample-inquiry">Sample message</label>
        <textarea
          className="field-control"
          id="sample-inquiry"
          name="sample-message"
          autoComplete="off"
          maxLength={300}
          value={message}
          onChange={event => setMessage(event.target.value)}
        />
      </div>
      <button
        className="button button--primary"
        type="button"
        disabled={!trimmed}
        onClick={() => setPreview(apartmentTitle ? `${apartmentTitle}\n${trimmed}` : trimmed)}
      >
        Preview message
      </button>
      <p className="inquiry-result" role="status">{preview}</p>
    </div>
  )
}
