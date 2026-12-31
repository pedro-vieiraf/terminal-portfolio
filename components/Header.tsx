'use client';

import { Fragment, useState } from 'react';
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
  // Keeping the page where the menu was opened closes it on any navigation.
  const [menuPage, setMenuPage] = useState<string | null>(null);
  const open = menuPage === pathname;
  const lang = pathname === '/pt' || pathname.startsWith('/pt/') ? 'pt' : 'en';
  const path = lang === 'pt' ? pathname.slice(3) || '/' : pathname;
  const { ui, projects, experience, contact } = content[lang];
  const links = [
    ['/projects', projects.title],
    ['/experience', experience.title],
    ['/contact', contact.title],
  ];

  return (
    <header lang={lang === 'pt' ? 'pt-BR' : 'en'} className="flex w-full flex-wrap items-center gap-x-2 py-4 sm:px-6 md:gap-x-6">
      <a href="#content" className="sr-only focus:not-sr-only">{ui.skip}</a>
      <Link href={localPath(lang, '/')} className="text-xl font-bold text-primary">{'>_ pedro'}</Link>

      <button
        type="button"
        onClick={() => setMenuPage(open ? null : pathname)}
        aria-label={ui.menu}
        aria-expanded={open}
        aria-controls="menu"
        className="order-2 -mr-2 cursor-pointer p-2 md:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-6 w-6">
          <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>

      <nav
        id="menu"
        aria-label={ui.nav}
        className={`${open ? 'flex' : 'hidden'} order-3 mt-2 w-full flex-col border-y border-strong py-2 md:order-none md:mt-0 md:flex md:w-auto md:flex-row md:gap-x-6 md:border-0 md:py-0`}
      >
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={localPath(lang, href)}
            aria-current={path === href ? 'page' : undefined}
            className="py-3 underline-offset-4 md:py-1 hover:underline aria-[current=page]:underline"
          >
            /{label.toLowerCase()}
          </Link>
        ))}
      </nav>

      <div className="order-1 ml-auto flex items-center gap-2 md:order-none">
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
