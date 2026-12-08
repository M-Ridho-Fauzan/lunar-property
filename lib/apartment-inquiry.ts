import type { InquiryDestination } from './site-policy'
import { siteConfig } from './site-config'

export type RentalUnit = 'hour' | 'night' | 'day' | 'month'

export type InquiryOption = {
  id: string
  label: string
  unit: RentalUnit
  minDuration: number
  maxDuration: number
  enabled: boolean
}

export type InquiryApartment = {
  title: string
  slug: string
  maxGuests: number
  options: readonly InquiryOption[]
}

export type InquiryField = 'option' | 'arrival' | 'duration' | 'guests' | 'visitor' | 'notes'
export type InquiryInput = Record<InquiryField, string>
export type InquiryErrors = Partial<Record<InquiryField, string>>

export const visitorLimit = 80
export const notesLimit = 300

const siteCalendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: siteConfig.timeZone.id, year: 'numeric', month: '2-digit', day: '2-digit'
})

export function getSiteDate(now = new Date()) {
  const parts = Object.fromEntries(siteCalendar.formatToParts(now).map(({ type, value }) => [type, value]))
  return `${parts.year}-${parts.month}-${parts.day}`
}

export function formatDuration(amount: number, unit: RentalUnit) {
  return `${amount} ${unit}${amount === 1 ? '' : 's'}`
}

function isDate(value: string, today: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < today) return false
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function isCount(value: string, min: number, max: number) {
  const count = Number(value)
  return /^\d+$/.test(value) && Number.isSafeInteger(count) && count >= min && count <= max
}

export function buildInquiry(
  apartment: InquiryApartment,
  input: InquiryInput,
  today: string
): { errors: InquiryErrors } | { message: string } {
  const errors: InquiryErrors = {}
  const option = apartment.options.find(item => item.enabled && item.id === input.option)
  const visitor = input.visitor.trim()
  const notes = input.notes.trim()

  if (!option) errors.option = 'Choose an available rental option.'
  if (!isDate(input.arrival, today)) errors.arrival = `Choose today or a later arrival date (${siteConfig.timeZone.label}).`
  if (option && !isCount(input.duration, option.minDuration, option.maxDuration)) {
    errors.duration = option.minDuration === option.maxDuration
      ? `Enter a duration of ${formatDuration(option.minDuration, option.unit)}.`
      : `Enter a duration from ${option.minDuration} to ${formatDuration(option.maxDuration, option.unit)}.`
  }
  if (!isCount(input.guests, 1, apartment.maxGuests)) {
    errors.guests = `Enter a guest count from 1 to ${apartment.maxGuests}.`
  }
  if (!visitor || input.visitor.length > visitorLimit || /[\r\n]/.test(visitor)) {
    errors.visitor = `Enter your name in up to ${visitorLimit} characters.`
  }
  if (input.notes.length > notesLimit) errors.notes = `Use up to ${notesLimit} characters.`
  if (!option || Object.keys(errors).length) return { errors }

  return {
    message: [
      `Hello ${siteConfig.name}, I’d like to ask about this apartment.`,
      '',
      `Apartment: ${apartment.title} (${apartment.slug})`,
      `Rental option: ${option.label}`,
      `Arrival: ${input.arrival} (${siteConfig.timeZone.label})`,
      `Duration: ${formatDuration(Number(input.duration), option.unit)}`,
      `Guests: ${Number(input.guests)}`,
      `Name: ${visitor}`,
      ...(notes ? [`Notes: ${notes}`] : [])
    ].join('\n')
  }
}

export function getWhatsAppLink(destination: InquiryDestination | null, origin: string, message: string) {
  if (!destination || origin !== destination.origin) return null
  const query = new URLSearchParams({ text: message }).toString().replaceAll('+', '%20')
  return `https://wa.me/${destination.recipient}?${query}`
}
