'use client'

import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import { siteConfig } from '@/lib/site-config'

const dayMs = 86_400_000
const dateFormat = new Intl.DateTimeFormat(siteConfig.dateLocale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const monthFormat = new Intl.DateTimeFormat(siteConfig.dateLocale, { month: 'long', year: 'numeric', timeZone: 'UTC' })
const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const civilDay = (value: string) => Date.parse(`${value}T00:00:00Z`) / dayMs
export const formatStayDay = (day: number) => dateFormat.format(day * dayMs)

function monthOffset(day: number, offset = 0) {
  const date = new Date(day * dayMs)
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1) / dayMs
}

function weekday(day: number) {
  return (new Date(day * dayMs).getUTCDay() + 6) % 7
}

type Props = {
  active: 'checkIn' | 'checkOut'
  earliest: number
  today: number
  checkIn: number | null
  checkOut: number | null
  onSelect: (day: number) => void
  onClear: () => void
}

export function StayCalendar({ active, earliest, today, checkIn, checkOut, onSelect, onClear }: Props) {
  const initialDay = Math.max(earliest, (active === 'checkIn' ? checkIn : checkOut) ?? earliest)
  const [month, setMonth] = useState(() => monthOffset(initialDay))
  const [focusedDay, setFocusedDay] = useState(initialDay)
  const calendar = useRef<HTMLDivElement>(null)
  const moveFocus = useRef(false)
  const nextMonth = monthOffset(month, 1)

  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    calendar.current?.querySelector<HTMLButtonElement>(`[data-day="${focusedDay}"]`)?.focus()
  }, [focusedDay, month])

  function moveMonth(offset: number) {
    const target = monthOffset(month, offset)
    setMonth(target)
    setFocusedDay(Math.max(target, earliest))
  }

  function handleDayKey(event: KeyboardEvent<HTMLButtonElement>, day: number) {
    const offsets: Record<string, number> = {
      ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7,
      Home: -weekday(day), End: 6 - weekday(day)
    }
    const offset = offsets[event.key]
    if (offset === undefined) return
    event.preventDefault()
    const target = Math.max(earliest, day + offset)
    if (target === day) return
    const button = calendar.current?.querySelector<HTMLButtonElement>(`[data-day="${target}"]`)
    if (!button?.getClientRects().length) setMonth(monthOffset(target))
    moveFocus.current = true
    setFocusedDay(target)
  }

  function renderMonth(firstDay: number) {
    const label = monthFormat.format(firstDay * dayMs)
    const lastDay = monthOffset(firstDay, 1) - 1
    const start = firstDay - weekday(firstDay)
    const weeks = Math.ceil((lastDay - start + 1) / 7)

    return (
      <table key={firstDay} className="stay-month" aria-label={label}>
        <caption>{label}</caption>
        <thead><tr>{weekdays.map(day => <th key={day} scope="col" abbr={day}>{day.slice(0, 2)}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: weeks }, (_, week) => (
            <tr key={week}>
              {Array.from({ length: 7 }, (_, index) => {
                const day = start + week * 7 + index
                const selected = day === checkIn || day === checkOut
                const inRange = checkIn !== null && checkOut !== null && day > checkIn && day < checkOut
                return (
                  <td key={day}>
                    {day >= firstDay && day <= lastDay && (
                      <button
                        type="button"
                        className="stay-day"
                        aria-label={formatStayDay(day)}
                        aria-current={day === today ? 'date' : undefined}
                        aria-pressed={selected}
                        data-day={day}
                        data-range={inRange || undefined}
                        disabled={day < earliest}
                        tabIndex={day === focusedDay ? 0 : -1}
                        onFocus={() => setFocusedDay(day)}
                        onKeyDown={event => handleDayKey(event, day)}
                        onClick={() => onSelect(day)}
                      >
                        {day - firstDay + 1}
                      </button>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    )
  }

  return (
    <div ref={calendar}>
      <div className="stay-calendar-body">
        <button type="button" className="button stay-calendar-prev" aria-label="Previous month" disabled={month <= monthOffset(earliest)} onClick={() => moveMonth(-1)}><IconChevronLeft size={18} aria-hidden="true" /></button>
        <button type="button" className="button stay-calendar-next" aria-label="Next month" onClick={() => moveMonth(1)}><IconChevronRight size={18} aria-hidden="true" /></button>
        <div className="stay-months">{renderMonth(month)}{renderMonth(nextMonth)}</div>
      </div>
      <div className="stay-panel-footer">
        <button type="button" className="text-link" onClick={() => { setMonth(monthOffset(today)); setFocusedDay(today); onClear() }}>Clear dates</button>
        <div className="stay-date-summary" aria-live="polite">
          <span aria-current={active === 'checkIn' ? 'true' : undefined}>{checkIn === null ? 'Add check-in' : formatStayDay(checkIn)}</span>
          <span aria-hidden="true"> — </span>
          <span aria-current={active === 'checkOut' ? 'true' : undefined}>{checkOut === null ? 'Add check-out' : formatStayDay(checkOut)}</span>
        </div>
      </div>
    </div>
  )
}
