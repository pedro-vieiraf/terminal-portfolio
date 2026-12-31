import type { ReactNode } from 'react';

export type Lang = 'en' | 'pt';
export type PageKey = 'home' | 'projects' | 'experience' | 'contact';

export interface Line {
  prefix: 'system' | 'pedro';
  text: ReactNode;
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  image: { src: string; alt: string; width: number; height: number };
  story: { label: string; text: string }[];
  output?: { caption: string; text: string };
  technologies: string[];
  links: { label: string; url: string }[];
}

export interface Content {
  meta: Record<PageKey, { title: string; description: string }>;
  ui: { skip: string; theme: string; nav: string; menu: string; footer: string };
  hero: { role: string; facts: string; projects: string; resume: string; contact: string };
  chat: Line[];
  projects: { title: string; intro: string; items: Project[] };
  experience: {
    title: string;
    jobs: { role: string; place: string; period: string; points: string[] }[];
    skillsTitle: string;
    skills: { where: string; items: string }[];
    educationTitle: string;
    education: { name: string; place: string; period: string }[];
    languages: string;
  };
  contact: { title: string; intro: string; email: string; resumesTitle: string };
}
