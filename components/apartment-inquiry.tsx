'use client'

import { IconBrandWhatsapp } from '@tabler/icons-react'
import { useState, type FormEvent } from 'react'

import { NativeSelect } from '@/components/ui/native-select'
import {
  buildInquiry, formatDuration, getSiteDate, getWhatsAppLink, notesLimit, visitorLimit,
  type InquiryApartment, type InquiryErrors, type InquiryField
} from '@/lib/apartment-inquiry'
import { siteConfig } from '@/lib/site-config'
import type { InquiryDestination } from '@/lib/site-policy'

const fields = ['option', 'arrival', 'duration', 'guests', 'visitor', 'notes'] as const
const fieldId = (field: InquiryField) => `inquiry-${field}`

export function ApartmentInquiry({ apartment, destination }: {
  apartment: InquiryApartment
  destination: InquiryDestination | null
}) {
  const options = apartment.options.filter(option => option.enabled)
  const [optionId, setOptionId] = useState(options[0]?.id ?? '')
  const [errors, setErrors] = useState<InquiryErrors>({})
  const [preview, setPreview] = useState<{ message: string; href: string | null } | null>(null)
  const selected = options.find(option => option.id === optionId)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const elements = event.currentTarget.elements
    function read(field: InquiryField) {
      const control = elements.namedItem(fieldId(field))
      return control instanceof HTMLInputElement || control instanceof HTMLSelectElement ||
        control instanceof HTMLTextAreaElement ? control.value : ''
    }

    const result = buildInquiry(apartment, {
      option: read('option'), arrival: read('arrival'), duration: read('duration'),
      guests: read('guests'), visitor: read('visitor'), notes: read('notes')
    }, getSiteDate())

    if ('errors' in result) {
      setErrors(result.errors)
      setPreview(null)
      const first = fields.find(field => result.errors[field])
      if (first) requestAnimationFrame(() => {
        const invalid = document.getElementById(fieldId(first))
        invalid?.focus({ preventScroll: true })
        invalid?.scrollIntoView({ block: 'center' })
      })
      return
    }

    setErrors({})
    setPreview({
      message: result.message,
      href: getWhatsAppLink(destination, window.location.origin, result.message)
    })
    requestAnimationFrame(() => document.getElementById('inquiry-preview')?.focus())
  }

  function control(field: InquiryField, hint?: string) {
    const id = fieldId(field)
    const describedBy = [hint, errors[field] && `${id}-error`].filter(Boolean).join(' ')
    return { id, 'aria-invalid': errors[field] ? true : undefined, 'aria-describedby': describedBy || undefined }
  }

  function error(field: InquiryField) {
    return errors[field] && <p className="inquiry-error" id={`${fieldId(field)}-error`}>{errors[field]}</p>
  }

  return (
    <form className="inquiry-form" aria-label={`Inquiry for ${apartment.title}`} action="#inquiry" noValidate
      onSubmit={submit}
      onChange={event => {
        setPreview(null)
        const target = event.target as HTMLElement
        const field = fields.find(field => fieldId(field) === target.id)
        if (field) setErrors(previous => ({
          ...previous, [field]: undefined, ...(field === 'option' && { duration: undefined })
        }))
      }}
    >
      {/* Controls have IDs for labels and local reads, so a pre-hydration GET cannot include their values. */}
      <div className="field">
        <label htmlFor={fieldId('option')}>Rental option</label>
        <NativeSelect className="field-control" {...control('option')} required value={optionId}
          onChange={event => setOptionId(event.target.value)}>
          {options.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
        </NativeSelect>
        {error('option')}
      </div>
      <div className="inquiry-fields">
        <div className="field">
          <label htmlFor={fieldId('arrival')}>Arrival date</label>
          <input className="field-control" type="date" required {...control('arrival', 'inquiry-date-hint')} />
          <p className="muted inquiry-hint" id="inquiry-date-hint">{siteConfig.timeZone.label}</p>
          {error('arrival')}
        </div>
        <div className="field">
          <label htmlFor={fieldId('duration')}>Duration</label>
          <input className="field-control" type="number" inputMode="numeric" required step={1}
            min={selected?.minDuration} max={selected?.maxDuration} {...control('duration', 'inquiry-duration-hint')} />
          <p className="muted inquiry-hint" id="inquiry-duration-hint">
            {selected && (selected.minDuration === selected.maxDuration
              ? formatDuration(selected.minDuration, selected.unit)
              : `${selected.minDuration}–${formatDuration(selected.maxDuration, selected.unit)}`)}
          </p>
          {error('duration')}
        </div>
        <div className="field">
          <label htmlFor={fieldId('guests')}>Guests</label>
          <input className="field-control" type="number" inputMode="numeric" required min={1}
            max={apartment.maxGuests} step={1} {...control('guests', 'inquiry-guests-hint')} />
          <p className="muted inquiry-hint" id="inquiry-guests-hint">Maximum {apartment.maxGuests}</p>
          {error('guests')}
        </div>
        <div className="field">
          <label htmlFor={fieldId('visitor')}>Your name</label>
          <input className="field-control" type="text" required autoComplete="off"
            maxLength={visitorLimit} {...control('visitor')} />
          {error('visitor')}
        </div>
      </div>
      <div className="field">
        <label htmlFor={fieldId('notes')}>Notes (optional)</label>
        <textarea className="field-control" rows={2} maxLength={notesLimit} {...control('notes')} />
        {error('notes')}
      </div>
      <button type="submit" className="button button--primary">Preview message</button>
      <div aria-live="polite">
        {preview && (
          <div className="inquiry-preview" id="inquiry-preview" role="region" aria-label="Message preview" tabIndex={-1}>
            <h3>Message preview</h3>
            <p className="inquiry-result">{preview.message}</p>
            {preview.href ? (
              <>
                <p className="muted">Review your message and press Send in WhatsApp.</p>
                <a className="button button--primary" href={preview.href} rel="noreferrer">
                  <IconBrandWhatsapp aria-hidden="true" size={20} /> Open WhatsApp
                </a>
              </>
            ) : <p className="muted">Local preview · WhatsApp handoff unavailable here.</p>}
          </div>
        )}
      </div>
    </form>
  )
}
