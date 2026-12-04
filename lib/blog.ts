import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const BLOG_DIR = path.join(process.cwd(), 'content/blog')

export type BlogCategory = 'Operations' | 'CRM' | 'WhatsApp' | 'Automation' | 'Case Study'

export type BlogLang = 'en' | 'hi' | 'ta'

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
  /** Page language. English posts omit it. Hindi is `hi`, Tamil is `ta`. */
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
    lang: data.lang === 'hi' || data.lang === 'ta' ? data.lang : 'en',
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
const TAMIL_SLUG_SUFFIX = '-tamil'

/** Hindi posts use the English slug plus `-hindi`. Tamil posts use `-tamil`. */
export function blogLangFromSlug(slug: string): BlogLang {
  if (slug.endsWith(HINDI_SLUG_SUFFIX)) return 'hi'
  if (slug.endsWith(TAMIL_SLUG_SUFFIX)) return 'ta'
  return 'en'
}

export function englishBlogSlug(slug: string): string {
  if (slug.endsWith(HINDI_SLUG_SUFFIX)) return slug.slice(0, -HINDI_SLUG_SUFFIX.length)
  if (slug.endsWith(TAMIL_SLUG_SUFFIX)) return slug.slice(0, -TAMIL_SLUG_SUFFIX.length)
  return slug
}

/**
 * hreflang paths for every published language of this post.
 * Codes match the RO pages. x-default is the English URL.
 * A pair with only English and Hindi stays en-IN / hi-IN. Tamil is included when that file is published.
 */
export function blogLanguageAlternates(slug: string): Record<string, string> | undefined {
  const en = englishBlogSlug(slug)
  const versions: Array<[string, string]> = [
    ['en-IN', en],
    ['hi-IN', `${en}${HINDI_SLUG_SUFFIX}`],
    ['ta-IN', `${en}${TAMIL_SLUG_SUFFIX}`],
  ]
  const published = versions.filter(([, version]) => getPostBySlug(version)?.isPublished)
  if (!getPostBySlug(en)?.isPublished || published.length < 2) return undefined
  return {
    ...Object.fromEntries(published.map(([code, version]) => [code, `/blog/${version}`])),
    'x-default': `/blog/${en}`,
  }
}

const TRANSLATION_LINKS: Record<BlogLang, { hrefLang: 'en-IN' | 'hi-IN' | 'ta-IN'; label: string }> = {
  en: { hrefLang: 'en-IN', label: 'English' },
  hi: { hrefLang: 'hi-IN', label: 'हिन्दी' },
  ta: { hrefLang: 'ta-IN', label: 'தமிழ்' },
}

/** Other published languages of this post, for the on-page switch. */
export function blogTranslations(slug: string): Array<{
  href: string
  hrefLang: 'en-IN' | 'hi-IN' | 'ta-IN'
  label: string
  lang: BlogLang
}> {
  const alternates = blogLanguageAlternates(slug)
  if (!alternates) return []
  const current = blogLangFromSlug(slug)
  return (Object.keys(TRANSLATION_LINKS) as BlogLang[])
    .filter((lang) => lang !== current && alternates[TRANSLATION_LINKS[lang].hrefLang])
    .map((lang) => ({
      href: alternates[TRANSLATION_LINKS[lang].hrefLang],
      hrefLang: TRANSLATION_LINKS[lang].hrefLang,
      label: TRANSLATION_LINKS[lang].label,
      lang,
    }))
}
