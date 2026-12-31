'use client';

import { Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { content, localPath } from '@/content';
import darkIcon from '@/public/icons/theme/lamp-dark-mode.svg';
import lightIcon from '@/public/icons/theme/lamp-light-mode.svg';

const languages = [
  { code: 'pt', short: 'PT', name: 'Português', tag: 'pt-BR' },
  { code: 'en', short: 'EN', name: 'English', tag: 'en' },
] as const;

function toggleTheme() {
  const light = document.documentElement.classList.toggle('theme-latte');
  try {
    localStorage.setItem('theme', light ? 'light' : 'dark');
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
}

export default function Header() {
  const pathname = usePathname();
  const lang = pathname === '/pt' || pathname.startsWith('/pt/') ? 'pt' : 'en';
  const path = lang === 'pt' ? pathname.slice(3) || '/' : pathname;
  const { ui, projects, experience, contact } = content[lang];
  const links = [
    ['/projects', projects.title],
    ['/experience', experience.title],
    ['/contact', contact.title],
  ];

  return (
    <header lang={lang === 'pt' ? 'pt-BR' : 'en'} className="flex w-full flex-wrap items-center gap-x-6 gap-y-1 py-4 sm:px-6">
      <a href="#content" className="sr-only focus:not-sr-only">{ui.skip}</a>
      <Link href={localPath(lang, '/')} className="text-xl font-bold text-primary">{'>_ pedro'}</Link>

      <nav aria-label={ui.nav} className="order-last flex w-full gap-x-4 text-sm md:order-none md:w-auto md:gap-x-6 md:text-base">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={localPath(lang, href)}
            aria-current={path === href ? 'page' : undefined}
            className="py-1 underline-offset-4 hover:underline aria-[current=page]:underline"
          >
            /{label.toLowerCase()}
          </Link>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <div className="flex items-center text-sm">
          {languages.map(({ code, short, name, tag }, index) => (
            <Fragment key={code}>
              {index > 0 && <span aria-hidden="true" className="text-muted">/</span>}
              <Link
                href={localPath(code, path)}
                hrefLang={tag}
                lang={tag}
                aria-label={`${short}, ${name}`}
                aria-current={code === lang ? 'true' : undefined}
                className={`p-2 hover:underline ${code === lang ? 'font-bold' : 'text-muted'}`}
              >
                {short}
              </Link>
            </Fragment>
          ))}
        </div>
        <button type="button" onClick={toggleTheme} aria-label={ui.theme} className="cursor-pointer p-2">
          <Image src={darkIcon} alt="" className="dark-only h-5 w-5" />
          <Image src={lightIcon} alt="" className="light-only h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
