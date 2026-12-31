import type { ReactNode } from 'react';
import type { Lang } from '@/content/types';

export default function PageLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <main
      id="content"
      lang={lang === 'pt' ? 'pt-BR' : 'en'}
      className="mx-auto flex w-full flex-1 flex-col gap-y-6 pt-4 md:w-160 md:pt-8"
    >
      {children}
    </main>
  );
}
