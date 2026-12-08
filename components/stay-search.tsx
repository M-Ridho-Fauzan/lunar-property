'use client'

import { IconArrowRight, IconCalendar, IconChevronDown, IconMinus, IconPlus, IconUsers } from '@tabler/icons-react'
import Link from 'next/link'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'

import { civilDay, formatStayDay, StayCalendar } from '@/components/stay-calendar'
import { formatDuration, getJakartaDate } from '@/lib/apartment-inquiry'

export type StaySearchApartment = {
  title: string
  permalink: string
  demo: boolean
  maxGuests: number
  nightlyOptions: { minDuration: number; maxDuration: number }[]
}

const fields = [
  { key: 'checkIn', label: 'Check-in', Icon: IconCalendar },
  { key: 'checkOut', label: 'Check-out', Icon: IconCalendar },
  { key: 'guests', label: 'Guests', Icon: IconUsers }
] as const

type Field = typeof fields[number]['key']

function GuestCounter({ label, singular, value, minimum, onChange }: {
  label: string
  singular: string
  value: number
  minimum: number
  onChange: (value: number) => void
}) {
  return (
    <div className="stay-guest-row" role="group" aria-label={label}>
      <span>{label}</span>
      <div className="stay-counter">
        <button type="button" className="button" aria-label={`Remove ${singular}`} disabled={value <= minimum} onClick={() => onChange(value - 1)}><IconMinus size={16} aria-hidden="true" /></button>
        <span>{value}</span>
        <button type="button" className="button" aria-label={`Add ${singular}`} onClick={() => onChange(value + 1)}><IconPlus size={16} aria-hidden="true" /></button>
      </div>
    </div>
  )
}

export function StaySearch({ apartments }: { apartments: StaySearchApartment[] }) {
  const [open, setOpen] = useState<Field | null>(null)
  const [today, setToday] = useState(0)
  const [checkIn, setCheckIn] = useState<number | null>(null)
  const [checkOut, setCheckOut] = useState<number | null>(null)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState<{ nights: number; guests: number } | null>(null)
  const form = useRef<HTMLFormElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const resultsHeading = useRef<HTMLHeadingElement>(null)
  const id = useId()
  const guestSummary = `${adults} ${adults === 1 ? 'adult' : 'adults'}${children ? `, ${children} ${children === 1 ? 'child' : 'children'}` : ''}`

  useEffect(() => {
    const dock = form.current
    if (!dock) return
    function updateWidth() {
      dock?.toggleAttribute('data-compact', window.scrollY > 0)
    }
    updateWidth()
    window.addEventListener('scroll', updateWidth, { passive: true })
    return () => window.removeEventListener('scroll', updateWidth)
  }, [])

  useEffect(() => {
    const dock = form.current
    const preview = panel.current
    if (!open || !dock || !preview) return
    const viewport = window.visualViewport
    const header = document.querySelector('.site-header')

    function placePanel() {
      if (!dock || !preview) return
      const bounds = dock.getBoundingClientRect()
      const top = viewport?.offsetTop ?? 0
      const bottom = top + (viewport?.height ?? window.innerHeight)
      const clearTop = Math.max(top, header?.getBoundingClientRect().bottom ?? top)
      const gap = Number.parseFloat(getComputedStyle(preview).marginBlockStart)
      const above = bounds.top - clearTop
      const below = bottom - bounds.bottom
      preview.dataset.side = above >= below ? 'above' : 'below'
      preview.style.maxBlockSize = `${Math.max(0, Math.max(above, below) - 2 * gap)}px`
    }
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !dock?.contains(event.target)) setOpen(null)
    }

    placePanel()
    preview.focus({ preventScroll: true })
    const resize = new ResizeObserver(placePanel)
    resize.observe(dock)
    window.addEventListener('resize', placePanel)
    viewport?.addEventListener('resize', placePanel)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      resize.disconnect()
      window.removeEventListener('resize', placePanel)
      viewport?.removeEventListener('resize', placePanel)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  useEffect(() => {
    if (submitted) resultsHeading.current?.focus()
  }, [submitted])

  function openField(field: Field) {
    setToday(civilDay(getJakartaDate()))
    setOpen(field)
  }

  function closePanel() {
    form.current?.querySelector<HTMLButtonElement>(`[data-stay-field="${open}"]`)?.focus({ preventScroll: true })
    setOpen(null)
  }

  function selectDate(day: number) {
    setError('')
    setSubmitted(null)
    if (open === 'checkIn') {
      setCheckIn(day)
      if (checkOut !== null && checkOut <= day) setCheckOut(null)
      openField('checkOut')
    } else {
      setCheckOut(day)
      closePanel()
    }
  }

  function clearDates() {
    setCheckIn(null)
    setCheckOut(null)
    setSubmitted(null)
    setError('')
    openField('checkIn')
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (checkIn === null || checkIn < civilDay(getJakartaDate())) {
      setError('Choose a check-in date.')
      openField('checkIn')
      return
    }
    if (checkOut === null || checkOut <= checkIn) {
      setError('Choose a check-out date after check-in.')
      openField('checkOut')
      return
    }
    setOpen(null)
    setError('')
    setSubmitted({ nights: checkOut - checkIn, guests: adults + children })
  }

  const matches = submitted ? apartments.filter(({ maxGuests, nightlyOptions }) =>
    maxGuests >= submitted.guests && nightlyOptions.some(({ minDuration, maxDuration }) =>
      submitted.nights >= minDuration && submitted.nights <= maxDuration
    )
  ) : []
  const previews = {
    checkIn: checkIn === null ? 'Add date' : formatStayDay(checkIn),
    checkOut: checkOut === null ? 'Add date' : formatStayDay(checkOut),
    guests: guestSummary
  }

  return (
    <div className="stay-search">
      <noscript><p>Enable JavaScript to search by stay dates and guest count.</p></noscript>
      <form
        ref={form}
        className="stay-search-form"
        role="search"
        aria-label="Find an apartment"
        onSubmit={submit}
        onKeyDown={event => { if (event.key === 'Escape' && open) { event.preventDefault(); closePanel() } }}
        onBlur={event => {
          if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpen(null)
        }}
      >
        <div className="stay-bar">
          {fields.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              data-stay-field={key}
              className="stay-field"
              aria-expanded={open === key}
              aria-controls={open === key ? `${id}-panel` : undefined}
              onClick={() => open === key ? closePanel() : openField(key)}
            >
              <Icon size={20} aria-hidden="true" />
              <span><span className="stay-label">{label}</span><span className="stay-value">{previews[key]}</span></span>
              <IconChevronDown className="stay-chevron" size={16} aria-hidden="true" />
            </button>
          ))}
          <div className="stay-submit"><button type="submit" className="button button--primary">Check availability<IconArrowRight size={18} aria-hidden="true" /></button></div>
        </div>
        {error && <p className="stay-error" role="alert">{error}</p>}
        {open && (
          <div
            ref={panel}
            id={`${id}-panel`}
            role="group"
            aria-label={open === 'guests' ? 'Choose guests' : `Choose ${open === 'checkIn' ? 'check-in' : 'check-out'} date`}
            tabIndex={-1}
            className="stay-panel"
            data-panel={open}
          >
            {open === 'guests' ? (
              <>
                <GuestCounter label="Adults" singular="adult" value={adults} minimum={1} onChange={value => { setAdults(value); setSubmitted(null) }} />
                <GuestCounter label="Children" singular="child" value={children} minimum={0} onChange={value => { setChildren(value); setSubmitted(null) }} />
                <div className="stay-panel-footer"><span aria-live="polite">{guestSummary}</span><button type="button" className="button" onClick={closePanel}>Done</button></div>
              </>
            ) : (
              <StayCalendar
                key={open}
                active={open}
                earliest={open === 'checkOut' && checkIn !== null ? Math.max(today, checkIn + 1) : today}
                today={today}
                checkIn={checkIn}
                checkOut={checkOut}
                onSelect={selectDate}
                onClear={clearDates}
              />
            )}
          </div>
        )}
      </form>
      {submitted && (
        <section className="stay-results" aria-labelledby={`${id}-results`}>
          <h2 ref={resultsHeading} id={`${id}-results`} tabIndex={-1}>Matching apartments</h2>
          <p>{formatDuration(submitted.nights, 'night')} · {submitted.guests} {submitted.guests === 1 ? 'guest' : 'guests'}. Confirm dates with the property.</p>
          {matches.length ? (
            <ul>{matches.map(apartment => <li key={apartment.permalink}><Link className="text-link" href={apartment.permalink} prefetch={false}>{apartment.title}</Link>{apartment.demo && <span className="badge">Demo apartment</span>}</li>)}</ul>
          ) : <p>No apartments match this stay. Try a different length of stay or guest count.</p>}
        </section>
      )}
    </div>
  )
}
