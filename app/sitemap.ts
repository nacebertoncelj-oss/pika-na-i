import type { MetadataRoute } from 'next'

import { skupine } from '@/lib/storitve'

export const dynamic = 'force-static'

const DOMENA = 'https://pikanaistudio.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const strani = ['', '/storitve', '/o-nas', '/kako-do-nas', '/pogosta-vprasanja']
  const skupineStoritev = skupine.map((s) => `/storitve/${s.slug}`)
  return [...strani, ...skupineStoritev].map((pot) => ({
    url: `${DOMENA}${pot}/`.replace(/\/\/$/, '/'),
    lastModified: new Date(),
  }))
}
