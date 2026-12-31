import PageLayout from '@/components/PageLayout';
import { content } from '@/content';
import type { Lang } from '@/content/types';

export default function Experience({ lang }: { lang: Lang }) {
  const text = content[lang].experience;

  return (
    <PageLayout lang={lang}>
      <h1 className="text-2xl font-bold text-primary">{text.title}</h1>

      {text.jobs.map((job) => (
        <article key={job.place}>
          <h2 className="text-lg font-bold">{job.role}</h2>
          <p>{job.place}</p>
          <p className="text-sm text-muted">{job.period}</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {job.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}

      <section id="skills" className="scroll-mt-6 border-t border-strong pt-8">
        <h2 className="text-xl font-bold text-primary">{text.skillsTitle}</h2>
        <dl className="mt-4 flex flex-col gap-4">
          {text.skills.map(({ where, items }) => (
            <div key={where}>
              <dt className="font-bold text-secondary">{where}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-strong pt-8">
        <h2 className="text-xl font-bold text-primary">{text.educationTitle}</h2>
        <ul className="mt-4 flex flex-col gap-4">
          {text.education.map((item) => (
            <li key={item.place}>
              <p className="font-bold">{item.name}</p>
              <p>{item.place}</p>
              <p className="text-sm text-muted">{item.period}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4">{text.languages}</p>
      </section>
    </PageLayout>
  );
}
