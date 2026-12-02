import { getAllArticles } from '@/lib/articles'
import { SITE_URL } from '@/lib/seo'
import { getAllSpeakings } from '@/lib/speakings'

const staticRoutes = [
  { path: '/', priority: 1, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/speaking', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/articles', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/certificates', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/projects', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/quotes', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/impressum', priority: 0.2, changeFrequency: 'yearly' },
]

export default async function sitemap() {
  const [articles, speakings] = await Promise.all([
    getAllArticles(),
    getAllSpeakings(),
  ])

  return [
    ...staticRoutes.map(({ path, ...entry }) => ({
      url: new URL(path, SITE_URL).toString(),
      ...entry,
    })),
    ...articles.map((article) => ({
      url: new URL(`/articles/${article.slug}`, SITE_URL).toString(),
      lastModified: new Date(article.date),
      changeFrequency: 'yearly',
      priority: 0.7,
    })),
    ...speakings.map((event) => ({
      url: new URL(`/speaking/${event.slug}`, SITE_URL).toString(),
      lastModified: new Date(event.date),
      changeFrequency: 'yearly',
      priority: 0.5,
    })),
  ]
}
