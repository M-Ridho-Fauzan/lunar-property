import rehypePrettyCode from 'rehype-pretty-code'
import { defineCollection, defineConfig, s, type Schema } from 'velite'

import { apartmentSchema } from './lib/apartment-schema'
import { siteConfig } from './lib/site-config'
import { getSitePolicy, isApartmentPublishable, isPublishable } from './lib/site-policy'

const sitePolicy = getSitePolicy()

// Gate Markdown, MDX and asset schemas before they can copy anything to public/static.
function publicationSchema<T extends Schema>(
  schema: T,
  eligible = (record: Parameters<typeof isPublishable>[0]) => isPublishable(record, sitePolicy.mode)
) {
  return s.object({
    draft: s.boolean().default(false),
    verified: s.boolean().default(false),
    demo: s.boolean().default(false)
  }).passthrough()
    .transform(record => ({ eligible: eligible(record), record }))
    .pipe(s.discriminatedUnion('eligible', [
      s.object({ eligible: s.literal(false) }),
      s.object({ eligible: s.literal(true), record: schema })
    ]))
    .transform(entry => 'record' in entry ? entry.record : null)
}

const slugify = (input: string) =>
  input
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')

const icon = s.enum(['github', 'instagram', 'medium', 'twitter', 'youtube'])
const count = s.object({ total: s.number(), posts: s.number() }).default({ total: 0, posts: 0 })

const meta = s
  .object({
    title: s.string().optional(),
    description: s.string().optional(),
    keywords: s.array(s.string()).optional()
  })
  .default({})

const contentDate = () => s.string().transform((value, { addIssue }) => {
  // Legacy frontmatter omits the time zone. Interpret those times consistently as UTC.
  const hasNoTimeZone = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(value)
  const date = new Date(hasNoTimeZone ? `${value.replace(' ', 'T')}Z` : value)
  if (Number.isNaN(date.getTime())) {
    addIssue({ code: 'custom', message: 'Invalid date string', fatal: true })
    return value
  }
  return date.toISOString()
})

const options = defineCollection({
  name: 'Options',
  pattern: 'options/index.yml',
  single: true,
  schema: s.object({
    name: s.string().max(20),
    title: s.string().max(99),
    description: s.string().max(999).optional(),
    keywords: s.array(s.string()),
    author: s.object({ name: s.string(), email: s.string().email(), url: s.string().url() }),
    links: s.array(s.object({ text: s.string(), link: s.string(), type: s.enum(['navigation', 'footer', 'copyright']) })),
    socials: s.array(s.object({ name: s.string(), icon, link: s.string().optional(), image: s.image().optional() }))
  })
})

const categories = defineCollection({
  name: 'Category',
  pattern: 'categories/*.yml',
  schema: s
    .object({
      name: s.string().max(20),
      slug: s.slug('global', ['admin', 'login']),
      cover: s.image().optional(),
      description: s.string().max(999).optional(),
      count
    })
    .transform(data => ({ ...data, permalink: `/${data.slug}` }))
})

const tags = defineCollection({
  name: 'Tag',
  pattern: 'tags/index.yml',
  schema: s
    .object({
      name: s.string().max(20),
      slug: s.slug('global', ['admin', 'login']),
      cover: s.image().optional(),
      description: s.string().max(999).optional(),
      count
    })
    .transform(data => ({ ...data, permalink: `/${data.slug}` }))
})

const pages = defineCollection({
  name: 'Page',
  pattern: 'pages/**/*.mdx',
  schema: publicationSchema(s
    .object({
      title: s.string().max(99),
      slug: s.slug('global', ['admin', 'login', 'prototype', 'apartemen', 'posts', 'sitemap.xml', 'robots.txt', 'favicon.ico', 'apple-icon.png']),
      description: s.string().max(999).optional(),
      body: s.mdx()
    })
    .transform(data => ({ ...data, permalink: `/${data.slug}` })))
})

const posts = defineCollection({
  name: 'Post',
  pattern: 'posts/**/*.md',
  schema: publicationSchema(s
    .object({
      title: s.string().max(99),
      slug: s.slug('post'),
      date: contentDate(),
      updated: contentDate().optional(),
      cover: s.image().optional(),
      video: s.file().optional(),
      description: s.string().max(999).optional(),
      featured: s.boolean().default(false),
      categories: s.array(s.string()).default(['Journal']),
      tags: s.array(s.string()).default([]),
      meta: meta,
      toc: s.toc(),
      metadata: s.metadata(),
      excerpt: s.excerpt(),
      content: s.markdown()
    })
    .transform(data => ({ ...data, updated: data.updated ?? data.date, permalink: `/posts/${data.slug}` })))
})

const apartments = defineCollection({
  name: 'Apartment',
  pattern: 'apartments/**/*.mdx',
  schema: publicationSchema(
    apartmentSchema.transform(data => ({ ...data, permalink: `${siteConfig.routes.apartments}/${data.slug}` })),
    record => isApartmentPublishable(record, sitePolicy.mode, process.env.APARTMENT_WHATSAPP_RECIPIENT)
  )
})

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true
  },
  collections: { options, categories, tags, pages, posts, apartments },
  markdown: { rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark-high-contrast' }]] },
  prepare: ({ categories, tags, posts }) => {
    const docs = posts.filter(post => post != null)

    // missing categories, tags from posts or courses inlined
    const categoriesFromDoc = Array.from(new Set(docs.flatMap(i => i.categories))).filter(i => categories.find(j => j.name === i) == null)
    categories.push(...categoriesFromDoc.map(name => ({ name, slug: slugify(name), permalink: '', count: { total: 0, posts: 0 } })))
    for (const category of categories) {
      category.count.posts = docs.filter(j => j.categories.includes(category.name)).length
      category.count.total = category.count.posts
      category.permalink = `/${category.slug}`
    }

    const tagsFromDoc = Array.from(new Set(docs.flatMap(i => i.tags))).filter(i => tags.find(j => j.name === i) == null)
    tags.push(...tagsFromDoc.map(name => ({ name, slug: slugify(name), permalink: '', count: { total: 0, posts: 0 } })))
    for (const tag of tags) {
      tag.count.posts = docs.filter(j => j.tags.includes(tag.name)).length
      tag.count.total = tag.count.posts
      tag.permalink = `/${tag.slug}`
    }

    // push extra data to collections, it's ok!! but they are not type-safed
    // Object.assign(collections, {
    //   anything: { name: 'Anything', data: { name: 'Anything' } },
    //   list: ['one', 'two', 'three']
    // })

    // return false // return false to prevent velite from writing data to disk
  }
})
