import type { ReactNode } from 'react'

type CalloutTone = 'default' | 'warning' | 'danger'

export function Callout({ type = 'default', children }: { children?: ReactNode; type?: CalloutTone }) {
  return (
    <div className={`callout callout--${type}`}>
      {type === 'warning' && <span className="sr-only">Warning. </span>}
      {type === 'danger' && <span className="sr-only">Important. </span>}
      {children}
    </div>
  )
}
