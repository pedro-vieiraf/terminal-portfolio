import type { Metadata } from 'next';
import { en } from './en';
import { pt } from './pt';
import type { Content, Lang, PageKey } from './types';

export const content: Record<Lang, Content> = { en, pt };

export const paths = ['/', '/projects', '/experience', '/contact'];

export function localPath(lang: Lang, path: string) {
  if (lang === 'en') return path;
  return path === '/' ? '/pt' : `/pt${path}`;
}

export function pageMetadata(lang: Lang, page: PageKey): Metadata {
  const { title, description } = content[lang].meta[page];
  const path = page === 'home' ? '/' : `/${page}`;
  const url = localPath(lang, path);

  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: path, 'pt-BR': localPath('pt', path) } },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: lang === 'pt' ? 'pt_BR' : 'en_US',
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
