import { apartments, pages, posts } from '#velite'

// Velite skips null records. The filter also narrows the generated types.
export const publishedPages = pages.filter(page => page != null)
export const publishedPosts = posts.filter(post => post != null)
export const publishedApartments = apartments.filter(apartment => apartment != null)

export function getApartmentBySlug(slug: string) {
  return publishedApartments.find(apartment => apartment.slug === slug)
}

export function getPageBySlug(slug: string) {
  return publishedPages.find(page => page.slug === slug)
}

export function getPostBySlug(slug: string) {
  return publishedPosts.find(post => post.slug === slug)
}
