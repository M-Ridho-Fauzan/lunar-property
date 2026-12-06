import { s } from 'velite'

const text = s.string().trim().min(1)
const positiveInteger = s.number().int().positive().max(Number.MAX_SAFE_INTEGER)

const rentalOption = s.object({
  id: s.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  label: text,
  unit: s.enum(['hour', 'night', 'day', 'month']),
  minDuration: positiveInteger,
  maxDuration: positiveInteger,
  enabled: s.boolean(),
  price: s.object({
    amount: s.number().finite().nonnegative().max(Number.MAX_SAFE_INTEGER),
    currency: s.string().regex(/^[A-Z]{3}$/)
  }).optional()
})

const rentalOptions = s.array(rentalOption).min(1).superRefine((options, context) => {
  const ids = new Set<string>()
  options.forEach((option, index) => {
    if (ids.has(option.id)) {
      context.addIssue({ code: 'custom', path: [index, 'id'], message: 'Rental option IDs must be unique' })
    }
    ids.add(option.id)
    if (option.maxDuration < option.minDuration) {
      context.addIssue({ code: 'custom', path: [index, 'maxDuration'], message: 'Maximum duration must be at least the minimum' })
    }
  })

  if (!options.some(option => option.enabled)) {
    context.addIssue({ code: 'custom', message: 'At least one rental option must be enabled' })
  }
})

export const apartmentFacts = s.object({
  title: text.max(99),
  location: s.object({ city: text, building: text, address: text.optional() }),
  roomType: text,
  areaSqm: s.number().finite().positive(),
  maxGuests: positiveInteger,
  amenities: s.array(text).default([]),
  rentalOptions,
  demo: s.boolean().default(false),
  seo: s.object({ title: text.max(99).optional(), description: text.optional() }).optional()
})

const localImage = s.string().refine(path => {
  const segments = path.replace(/^\.\//, '').split('/')
  return !/[:\\?#]/.test(path) && segments.every(segment => segment && segment !== '..' && segment !== '.')
}, 'Use a local photo path within the apartment folder').pipe(s.image())

export const apartmentSchema = apartmentFacts.extend({
  slug: s.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).pipe(s.slug('apartments')),
  images: s.array(s.object({
    image: localImage,
    alt: text,
    credit: text.optional()
  })).min(1),
  body: s.mdx()
})
