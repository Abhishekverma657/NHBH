import { specialitiesData } from '../data/hospitalData';
import { siteConfig } from '../config/siteConfig';

export default function sitemap() {
  const base = siteConfig.brand.domain;
  const staticRoutes = ['', '/about', '/specialities', '/doctors', '/news', '/gallery', '/contact-us', '/book-appointment'];

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: path === '' ? 'daily' : 'weekly',
      priority: path === '' ? 1.0 : 0.8,
    })),
    ...specialitiesData.map((s) => ({
      url: `${base}/specialities/${s.id}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    })),
  ];
}
