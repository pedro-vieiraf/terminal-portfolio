'use client';

import { usePathname } from 'next/navigation';
import { content } from '@/content';

export default function Footer() {
  const pathname = usePathname();
  const lang = pathname === '/pt' || pathname.startsWith('/pt/') ? 'pt' : 'en';

  return (
    <footer lang={lang === 'pt' ? 'pt-BR' : 'en'} className="mt-8 w-full px-6 py-3 text-center text-xs text-muted">
      {`// ${content[lang].ui.footer}`}
    </footer>
  );
}
