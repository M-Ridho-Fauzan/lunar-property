import type { Apartment } from '#velite'
import { siteConfig } from '@/lib/site-config'

export function RentalOptions({ options }: { options: NonNullable<Apartment>['rentalOptions'] }) {
  return (
    <ul className="option-list">
      {options.filter(option => option.enabled).map(({ id, label, unit, minDuration, maxDuration, price }) => (
        <li key={id}>
          {label} · {minDuration === maxDuration ? minDuration : `${minDuration}–${maxDuration}`} {unit}{maxDuration !== 1 && 's'}
          {price && <> · {new Intl.NumberFormat(siteConfig.language, { style: 'currency', currency: price.currency }).format(price.amount)} per {unit}</>}
        </li>
      ))}
    </ul>
  )
}
