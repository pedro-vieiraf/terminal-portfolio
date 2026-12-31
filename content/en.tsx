import Link from 'next/link';
import { code, linkClass } from './links';
import type { Content } from './types';

export const en: Content = {
  meta: {
    home: {
      title: 'Pedro Vieira | Backend Developer',
      description: 'Backend developer in Canoas, Brazil. REST APIs with Java, Spring Boot, and PostgreSQL, tested against a real database.',
    },
    projects: {
      title: 'Projects | Pedro Vieira',
      description: 'Appointment System and Finora: two Java and Spring Boot projects, with the problem, the decision, and the result of each one.',
    },
    experience: {
      title: 'Experience | Pedro Vieira',
      description: 'Software development intern at SEDUC RS and former back-end developer at SouJunior Labs.',
    },
    contact: {
      title: 'Contact | Pedro Vieira',
      description: 'Email, LinkedIn, GitHub, and resume of Pedro Vieira.',
    },
  },
  ui: { skip: 'Skip to content', theme: 'Switch theme', nav: 'Main', menu: 'Menu', footer: 'built with care, coffee, and curiosity' },
  hero: {
    role: 'Backend Developer',
    facts: 'Canoas, Brazil · open to relocation · intern at SEDUC RS',
    projects: 'See projects',
    resume: 'Resume (PDF)',
    contact: 'Contact',
  },
  chat: [
    { prefix: 'system', text: 'pedro has joined the chat' },
    {
      prefix: 'pedro',
      text: (
        <>
          hey! i build REST APIs with Java and Spring Boot, and i’ve also worked with Node.js, TypeScript, and Python{' → '}
          <Link href="/experience#skills" className={linkClass}>/skills</Link>
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          what if two people book the same time at once? in my{' '}
          <Link href="/projects#appointment-system" className={linkClass}>Appointment System</Link>,
          {' '}only one gets it, and a test proves it
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          i also made <Link href="/projects#finora" className={linkClass}>Finora</Link>,
          {' '}the finance app i use every day
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          right now i&apos;m an intern at SEDUC RS, the state education department. before that, i worked on a tourism CMS at SouJunior Labs{' → '}
          <Link href="/experience" className={linkClass}>/experience</Link>
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          i&apos;m looking for a junior backend role. if your team&apos;s hiring, i&apos;d love to hear from you{' → '}
          <Link href="/contact" className={linkClass}>/contact</Link>
        </>
      ),
    },
    { prefix: 'pedro', text: '{\\__/}\n( •-•)\n/つ☕' },
  ],
  projects: {
    title: 'Projects',
    intro: 'Two Java and Spring Boot projects, and the main problem each one had to solve.',
    items: [
      {
        id: 'appointment-system',
        name: 'Appointment System',
        summary: 'Scheduling API for independent professionals, with a public booking page.',
        image: {
          src: '/images/appointment-system.webp',
          alt: 'Booking page with a date, a grid of free times, and a form asking for name and email',
          width: 1100,
          height: 690,
        },
        story: [
          { label: 'Problem', text: 'Two people can request overlapping times at the same moment. If the application only checks before saving, both can pass the check.' },
          { label: 'Decision', text: 'PostgreSQL enforces the rule. An exclusion constraint rejects overlapping intervals for the same professional, even when the requests arrive together.' },
          { label: 'Result', text: 'An integration test sends two overlapping requests at once: one is booked and the other gets a 409. The project has more than 200 automated tests running on GitHub Actions.' },
          { label: 'Limits', text: 'There is no public demo yet. It runs locally with one Docker Compose command.' },
        ],
        output: {
          caption: 'Two requests sent together to a local copy of the API (output shortened)',
          text: 'POST /appointments  14:00-15:00\n  201 Created\nPOST /appointments  14:30-15:30\n  409 Conflict',
        },
        technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Testcontainers', 'Docker'],
        links: [
          { label: 'Code', url: code.appointments },
          { label: 'The constraint', url: code.appointmentsConstraint },
          { label: 'The concurrency test', url: code.appointmentsTest },
        ],
      },
      {
        id: 'finora',
        name: 'Finora',
        summary: 'Personal finance app that I use every day, connected to bank accounts through Open Finance.',
        image: {
          src: '/images/finora.webp',
          alt: 'Finora dashboard with account balance, income, expenses, recent transactions, and upcoming bills',
          width: 1280,
          height: 900,
        },
        story: [
          { label: 'Problem', text: 'The bank sync runs again and again, and each run returns transactions that are already in the app.' },
          { label: 'Decision', text: 'Finora stores the ID that the bank data provider gives each transaction. The sync skips known IDs, and a unique constraint in the database backs that up.' },
          { label: 'Result', text: 'Syncing again does not create duplicates, and moving money between my own accounts does not count as spending. The back end has more than 500 automated tests.' },
          { label: 'Limits', text: 'The hosted version holds my own bank data, so it is not open to visitors. This screenshot uses invented data.' },
        ],
        technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Testcontainers', 'Docker', 'React Native (Expo)'],
        links: [
          { label: 'Code', url: code.finora },
          { label: 'The constraint', url: code.finoraConstraint },
          { label: 'The sync test', url: code.finoraTest },
        ],
      },
    ],
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        role: 'Software Development Intern',
        place: 'SEDUC RS, State Department of Education',
        period: 'May 2026 – present',
        points: [
          'Review AI-generated code and fix validation, formatting, and regular expressions in form submissions',
          'Built the entire light mode of an internal system that uses AI to summarize contracts hundreds of pages long',
          'Fixed interface bugs in that system and in another one, created to bring contracts together instead of using spreadsheets and 4 websites',
          'Find security problems through code review and testing, and use Selenium and Playwright in automations',
        ],
      },
      {
        role: 'Back-end Developer',
        place: 'SouJunior Labs, remote',
        period: 'Apr 2025 – May 2026',
        points: [
          'Built the back end of the first version of TurisMendes, a tourism CMS for the city of Mendes (RJ)',
          'Created REST APIs for trails, museums, and events, plus administrator authentication, with Node.js, Express, and TypeScript',
          'Modeled the data with MySQL and Prisma, and wrote automated tests for the business rules',
        ],
      },
    ],
    skillsTitle: 'Skills: what I use, and where',
    skills: [
      { where: 'My Java projects', items: 'Java 21, Spring Boot, Spring Data JPA, Spring Security, PostgreSQL, JUnit 5, Testcontainers, Maven, Docker, GitHub Actions' },
      { where: 'At SEDUC RS', items: 'JavaScript, Python, FastAPI, Node.js, PostgreSQL, Selenium, Playwright' },
      { where: 'At SouJunior Labs', items: 'Node.js, Express, TypeScript, MySQL, Prisma, Docker' },
      { where: 'Finora app and this site', items: 'TypeScript, React Native (Expo), React, Next.js, Tailwind CSS' },
    ],
    educationTitle: 'Education',
    education: [
      { name: 'Computer Science, bachelor’s degree', place: 'UniRitter', period: 'Oct 2025 – Dec 2029 (expected)' },
      { name: 'Full stack web development, 1,500 hours', place: 'Trybe', period: 'Feb 2023 – May 2024' },
      { name: 'Certification in Python', place: 'Trybe', period: 'May 2024' },
    ],
    languages: 'Portuguese (native), English (fluent), and Mandarin (basic)',
  },
  contact: {
    title: 'Contact',
    intro: 'Want to talk about a backend role? Send me an email or a message on LinkedIn.',
    email: 'Email',
    resumesTitle: 'Resume',
  },
};
