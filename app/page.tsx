import Link from 'next/link'

import { publishedPosts } from '@/lib/content'
import { getSitePolicy } from '@/lib/site-policy'

export default function Home() {
  return (
    <section className="content-stack">
      <h1 className="page-heading">{getSitePolicy().mode === 'prototype' ? 'Sample content' : 'Lunar Property'}</h1>
      {publishedPosts.length > 0 && (
        <ul className="card-list">
          {publishedPosts.map(post => (
            <li className="editorial-card" key={post.slug}>
              <div className="card-copy">
                <h2><Link href={post.permalink}>{post.title}</Link></h2>
                {(post.description || post.excerpt) && <p className="muted">{post.description || post.excerpt}</p>}
                {post.tags.length > 0 && <p className="muted">{post.tags.join(', ')}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
