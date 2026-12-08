import { IconChevronDown } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

// Source-adopted shadcn Native Select, styled with Lunar's existing field tokens.
export function NativeSelect({ className, ...props }: ComponentProps<'select'>) {
  return (
    <div className="relative min-w-0" data-slot="native-select-wrapper">
      <select {...props} data-slot="native-select" className={cn('native-select', className)} />
      <IconChevronDown aria-hidden="true" className="native-select-icon" size={16} />
    </div>
  )
}
