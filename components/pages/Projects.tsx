import Image from 'next/image';
import PageLayout from '@/components/PageLayout';
import { content } from '@/content';
import { linkClass } from '@/content/links';
import type { Lang } from '@/content/types';

export default function Projects({ lang }: { lang: Lang }) {
  const { title, intro, items } = content[lang].projects;

  return (
    <PageLayout lang={lang}>
      <div>
        <h1 className="text-2xl font-bold text-primary">{title}</h1>
        <p className="mt-2">{intro}</p>
      </div>

      {items.map((project, index) => (
        <article key={project.id} id={project.id} className="flex scroll-mt-6 flex-col gap-5 border-t border-strong pt-8">
          <div>
            <h2 className="text-xl font-bold">{project.name}</h2>
            <p className="mt-1">{project.summary}</p>
          </div>

          <Image
            {...project.image}
            alt={project.image.alt}
            priority={index === 0}
            sizes="(min-width: 768px) 640px, 100vw"
            className="h-auto w-full rounded-md border border-strong"
          />

          <dl className="flex flex-col gap-4">
            {project.story.map(({ label, text }) => (
              <div key={label} className="sm:grid sm:grid-cols-[7rem_1fr]">
                <dt className="font-bold text-secondary">{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>

          {project.output && (
            <figure>
              <pre className="overflow-x-auto rounded-md border border-strong bg-surface-hover p-4 text-sm">{project.output.text}</pre>
              <figcaption className="mt-2 text-sm text-muted">{project.output.caption}</figcaption>
            </figure>
          )}

          <p className="text-sm text-muted">{project.technologies.join(' · ')}</p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {project.links.map(({ label, url }) => (
              <li key={url}><a href={url} className={linkClass}>{label}</a></li>
            ))}
          </ul>
        </article>
      ))}
    </PageLayout>
  );
}
