import type { MetadataRoute } from 'next'
import { programs } from '@/content/programs'
import { site } from '@/content/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const paths = [
    '/',
    '/tentang',
    '/program',
    ...programs.filter((p) => p.hasDetail).map((p) => `/program/${p.slug}`),
    '/pengajar',
    '/cabang',
    '/daftar',
  ]
  return paths.map((path) => ({ url: `${site.url}${path}`, lastModified, changeFrequency: 'monthly', priority: path === '/' ? 1 : 0.7 }))
}
