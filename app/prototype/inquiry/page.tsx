import { notFound } from 'next/navigation'

import { getSitePolicy } from '@/lib/site-policy'

import { InquiryPreview } from './inquiry-preview'

export const metadata = {
  title: 'Prototype inquiry',
  description: 'Preview a sample inquiry locally without a recipient.'
}

export default function PrototypeInquiryPage() {
  if (getSitePolicy().mode !== 'prototype') notFound()

  return (
    <section className="editorial-grid">
      <div className="page-intro">
        <h1 className="page-heading">Prototype inquiry</h1>
        <p>Use sample text to see a local preview. This demo has no recipient.</p>
      </div>
      <InquiryPreview />
    </section>
  )
}
