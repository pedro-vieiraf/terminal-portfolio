import type { MetadataRoute } from 'next';
import { localPath, paths } from '@/content';
import { site } from '@/content/links';

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => [{ url: site + path }, { url: site + localPath('pt', path) }]);
}
