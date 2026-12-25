import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site-meta';

// Search and AI crawlers are welcome on the public site; the sitemap tells them which pages matter.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
