import Image from 'next/image';
import PageLayout from '@/components/PageLayout';
import { content } from '@/content';
import { email, github, linkClass, linkedin, resumes } from '@/content/links';
import type { Lang } from '@/content/types';
import githubDark from '@/public/icons/contact/github-dark-theme.svg';
import githubLight from '@/public/icons/contact/github-light-theme.svg';
import linkedinIcon from '@/public/icons/contact/linkedin.svg';
import mailDark from '@/public/icons/contact/mail-dark-theme.svg';
import mailLight from '@/public/icons/contact/mail-light-theme.svg';

export default function Contact({ lang }: { lang: Lang }) {
  const text = content[lang].contact;
  const contacts = [
    { name: text.email, detail: email, url: `mailto:${email}`, dark: mailDark, light: mailLight },
    { name: 'LinkedIn', detail: 'pedro-vieira-dev', url: linkedin, dark: linkedinIcon, light: linkedinIcon },
    { name: 'GitHub', detail: 'pedro-vieiraf', url: github, dark: githubDark, light: githubLight },
  ];

  return (
    <PageLayout lang={lang}>
      <div>
        <h1 className="text-2xl font-bold text-primary">{text.title}</h1>
        <p className="mt-2">{text.intro}</p>
      </div>

      <ul className="flex flex-col gap-3">
        {contacts.map((contact) => (
          <li key={contact.name}>
            <a href={contact.url} className="flex items-center gap-4 rounded-md border border-strong p-4 hover:bg-surface-hover">
              <Image src={contact.dark} width={32} height={32} alt="" className="dark-only" />
              <Image src={contact.light} width={32} height={32} alt="" className="light-only" />
              <span className="min-w-0">
                <span className="block font-bold">{contact.name}</span>
                <span className="block text-sm wrap-anywhere text-muted">{contact.detail}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <section>
        <h2 className="text-xl font-bold">{text.resumesTitle}</h2>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {Object.entries(resumes).map(([key, { file, label }]) => (
            <li key={key}><a href={file} className={linkClass}>{label}</a></li>
          ))}
        </ul>
      </section>
    </PageLayout>
  );
}
