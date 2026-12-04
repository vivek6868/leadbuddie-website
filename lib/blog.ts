import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const BLOG_DIR = path.join(process.cwd(), 'content/blog')

export type BlogCategory = 'Operations' | 'CRM' | 'WhatsApp' | 'Automation' | 'Case Study'

export type BlogLang = 'en' | 'hi'

export interface BlogPostMeta {
  title: string
  /** Optional search-result title when the editorial headline is intentionally longer. */
  seoTitle?: string
  description: string
  slug: string
  date: string
  author: string
  category: BlogCategory
  image: string
  readTimeMinutes: number
  isPublished: boolean
  /** Page language. English posts omit it. Hindi posts set `hi`. */
  lang: BlogLang
  /** Optional editorial update date. Omit it when a post has not been substantively updated. */
  dateModified?: string
}

export interface BlogPost extends BlogPostMeta {
  content: string
}

function getSlugFromFilename(filename: string): string {
  return filename.replace(/\.md$/, '')
}

function readPostBySlug(slug: string): BlogPost | null {
  const fullPath = path.join(BLOG_DIR, `${slug}.md`)
  if (!fs.existsSync(fullPath)) return null
  const raw = fs.readFileSync(fullPath, 'utf-8')
  const { data, content } = matter(raw)
  return {
    ...(data as BlogPostMeta),
    slug: data.slug ?? slug,
    isPublished: data.isPublished !== false,
    lang: data.lang === 'hi' ? 'hi' : 'en',
    content,
  }
}

/**
 * Returns all published posts, sorted by date desc.
 */
export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return []
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'))
  const posts: BlogPostMeta[] = []
  for (const file of files) {
    const slug = getSlugFromFilename(file)
    const post = readPostBySlug(slug)
    if (post && post.isPublished) {
      posts.push({
        title: post.title,
        ...(post.seoTitle && { seoTitle: post.seoTitle }),
        description: post.description,
        slug: post.slug,
        date: post.date,
        author: post.author,
        category: post.category,
        image: post.image,
        readTimeMinutes: post.readTimeMinutes,
        isPublished: post.isPublished,
        lang: post.lang,
        ...(post.dateModified && { dateModified: post.dateModified }),
      })
    }
  }
  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return posts
}

/**
 * Returns published slugs only (for generateStaticParams and sitemap).
 */
export function getAllSlugs(): string[] {
  return getAllPosts().map((p) => p.slug)
}

/**
 * Returns a single post by slug (including drafts). Use for post page; check isPublished for robots.
 */
export function getPostBySlug(slug: string): BlogPost | null {
  return readPostBySlug(slug)
}

/**
 * Returns categories that have at least one published post, in display order.
 */
const CATEGORY_ORDER: BlogCategory[] = ['Operations', 'Automation', 'WhatsApp', 'CRM', 'Case Study']

export function getCategories(): BlogCategory[] {
  const posts = getAllPosts()
  const seen = new Set<BlogCategory>()
  const result: BlogCategory[] = []
  for (const post of posts) {
    if (!seen.has(post.category)) {
      seen.add(post.category)
      result.push(post.category)
    }
  }
  return CATEGORY_ORDER.filter((c) => result.includes(c))
}

/**
 * Returns published posts in the given category, sorted by date desc.
 */
export function getPostsByCategory(category: BlogCategory): BlogPostMeta[] {
  return getAllPosts().filter((p) => p.category === category)
}

/**
 * Get related posts (published, exclude current slug), up to limit.
 */
export function getRelatedPosts(currentSlug: string, limit = 4): BlogPostMeta[] {
  const all = getAllPosts()
  const current = all.find((post) => post.slug === currentSlug)
  const candidates = all.filter((post) => post.slug !== currentSlug)
  if (!current) return candidates.slice(0, limit)

  // Prefer topical continuity, then fill remaining slots with the most recent work.
  const sameCategory = candidates.filter((post) => post.category === current.category)
  const otherCategories = candidates.filter((post) => post.category !== current.category)
  return [...sameCategory, ...otherCategories].slice(0, limit)
}

/**
 * Get related posts in the same category (published, exclude current slug), up to limit.
 */
export function getRelatedPostsByCategory(
  currentSlug: string,
  category: BlogCategory,
  limit = 3
): BlogPostMeta[] {
  const all = getAllPosts()
  return all
    .filter((p) => p.slug !== currentSlug && p.category === category)
    .slice(0, limit)
}

/** URL slug for a category: 'Case Study' -> 'case-study'. */
export function categorySlug(category: BlogCategory): string {
  return category.toLowerCase().replace(/\s+/g, '-')
}

/** The canonical listing path for a category. */
export function categoryPath(category: BlogCategory): string {
  return `/blog/category/${categorySlug(category)}`
}

/** Resolve a URL slug back to a category, or null when it matches none. */
export function categoryFromSlug(slug: string): BlogCategory | null {
  const wanted = slug.toLowerCase()
  return CATEGORY_ORDER.find((c) => categorySlug(c) === wanted) ?? null
}

const HINDI_SLUG_SUFFIX = '-hindi'

/** Hindi posts use the English slug plus `-hindi`. */
export function blogLangFromSlug(slug: string): BlogLang {
  return slug.endsWith(HINDI_SLUG_SUFFIX) ? 'hi' : 'en'
}

export function englishBlogSlug(slug: string): string {
  return slug.endsWith(HINDI_SLUG_SUFFIX) ? slug.slice(0, -HINDI_SLUG_SUFFIX.length) : slug
}

/**
 * hreflang paths when both the English post and its Hindi version are published.
 * Codes match the RO pages: en-IN, hi-IN, and x-default on the English URL.
 */
export function blogLanguageAlternates(slug: string): Record<string, string> | undefined {
  const en = englishBlogSlug(slug)
  const hi = `${en}${HINDI_SLUG_SUFFIX}`
  const enPost = getPostBySlug(en)
  const hiPost = getPostBySlug(hi)
  if (!enPost?.isPublished || !hiPost?.isPublished) return undefined
  return {
    'en-IN': `/blog/${en}`,
    'hi-IN': `/blog/${hi}`,
    'x-default': `/blog/${en}`,
  }
}

/** The other published language of this post, for the on-page switch. */
export function blogTranslation(slug: string): {
  href: string
  hrefLang: 'en-IN' | 'hi-IN'
  label: string
  lang: BlogLang
} | null {
  const alternates = blogLanguageAlternates(slug)
  if (!alternates) return null
  if (blogLangFromSlug(slug) === 'hi') {
    return { href: alternates['en-IN'], hrefLang: 'en-IN', label: 'English में पढ़ें', lang: 'en' }
  }
  return { href: alternates['hi-IN'], hrefLang: 'hi-IN', label: 'हिन्दी में पढ़ें', lang: 'hi' }
}
