import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site';
import { PROJECTS } from '@/data/projects';
import { ENGINEERING_NOTES } from '@/data/notes';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/projects',
    '/about',
    '/resume',
    '/notes',
    '/contact',
  ].map((route) => ({
    url: `${SITE_CONFIG.siteUrl}${route}`,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_CONFIG.siteUrl}/projects/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const noteRoutes = ENGINEERING_NOTES.map((note) => ({
    url: `${SITE_CONFIG.siteUrl}/notes/${note.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...noteRoutes];
}
