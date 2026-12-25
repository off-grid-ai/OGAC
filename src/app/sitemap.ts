import type { MetadataRoute } from 'next';
import { absoluteUrl, INDEXED_PATHS } from '@/lib/site-meta';

// The pages we want found, from the one list in site-meta.
export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXED_PATHS.map((p) => ({ url: absoluteUrl(p), changeFrequency: 'weekly', priority: p === '/' ? 1 : 0.8 }));
}
