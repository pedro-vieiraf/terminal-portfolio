import Link from 'next/link';
import PageLayout from '@/components/PageLayout';
import TerminalLine from '@/components/TerminalLine';
import { content, localPath } from '@/content';
import { resumes } from '@/content/links';
import type { Lang } from '@/content/types';

const buttonClass = 'rounded-md border border-strong px-4 py-2 hover:bg-surface-hover';

export default function Home({ lang }: { lang: Lang }) {
  const { hero, chat } = content[lang];

  return (
    <PageLayout lang={lang}>
      <section>
        <h1 className="text-3xl font-bold text-primary sm:text-4xl">Pedro Vieira</h1>
        <p className="mt-2 text-lg font-bold sm:text-xl">{hero.role}</p>
        <p className="mt-1 text-sm text-muted">{hero.facts}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <Link href={localPath(lang, '/projects')} className="rounded-md border border-primary bg-primary px-4 py-2 font-bold text-background">
            {hero.projects}
          </Link>
          <a href={resumes[lang].file} className={buttonClass}>{hero.resume}</a>
          <Link href={localPath(lang, '/contact')} className={buttonClass}>{hero.contact}</Link>
        </div>
      </section>

      {chat.map((line, index) => (
        <TerminalLine key={index} prefix={line.prefix} text={line.text} />
      ))}
    </PageLayout>
  );
}
