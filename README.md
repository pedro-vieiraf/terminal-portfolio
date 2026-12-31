# Pedro Vieira's portfolio

The personal site of a junior Java backend developer, in English and Portuguese. A short terminal-style chat introduces me, and the other pages show how I solved one real problem in each project.

[Visit the site](https://terminal-portfolio-chi-red.vercel.app/)

![Home page with name, role, links, and a short chat](docs/home.png)

## Pages

| Page | Content |
| --- | --- |
| `/` | Who I am, what I am looking for, and a short chat |
| `/projects` | [Appointment System](https://github.com/pedro-vieiraf/appointment-system) and [Finora](https://github.com/pedro-vieiraf/finora): problem, decision, result, and limits |
| `/experience` | Work, skills by where I used them, and education |
| `/contact` | Email, LinkedIn, GitHub, and resumes |

The Portuguese version lives under `/pt`.

## Run it

You need Node.js 24.

```bash
npm ci
npm run dev
```

Before opening a pull request, run the same checks as CI:

```bash
npm run lint
npm run build
npm test
```

`npm test` starts the production build and checks every page, title, and internal link.

## Edit the content

The text lives in `content/en.tsx` and `content/pt.tsx`. Both follow the type in `content/types.ts`, so the build fails if one language misses a section. Links to code and resumes are in `content/links.ts`.

Work goes from a feature branch to `develop`, then to `main`, which Vercel deploys.

Built with Next.js, React, TypeScript, and Tailwind CSS.
