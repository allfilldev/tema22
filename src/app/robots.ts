import type { MetadataRoute } from 'next'
import { site } from '@/content/site'

export const dynamic = 'force-static'

/** Brand fiktif dengan kontak All Fill Dev: semua crawler ditolak (PRD, pertanyaan terbuka no. 4). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', disallow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
