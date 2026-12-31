import Link from 'next/link';
import { code, linkClass } from './links';
import type { Content } from './types';

export const pt: Content = {
  meta: {
    home: {
      title: 'Pedro Vieira | Desenvolvedor Back-end',
      description: 'Desenvolvedor back-end em Canoas, RS. APIs REST com Java, Spring Boot e PostgreSQL, testadas com banco de dados real.',
    },
    projects: {
      title: 'Projetos | Pedro Vieira',
      description: 'Appointment System e Finora: dois projetos em Java e Spring Boot, com o problema, a decisão e o resultado de cada um.',
    },
    experience: {
      title: 'Experiência | Pedro Vieira',
      description: 'Estagiário de desenvolvimento de software na SEDUC RS e ex-desenvolvedor back-end na SouJunior Labs.',
    },
    contact: {
      title: 'Contato | Pedro Vieira',
      description: 'E-mail, LinkedIn, GitHub e currículo de Pedro Vieira.',
    },
  },
  ui: { skip: 'Ir para o conteúdo', theme: 'Trocar tema', nav: 'Principal', menu: 'Menu', footer: 'feito com cuidado, café e curiosidade' },
  hero: {
    role: 'Desenvolvedor Back-end',
    facts: 'Canoas, RS · disponível para mudança · estagiário na SEDUC RS',
    projects: 'Ver projetos',
    resume: 'Currículo (PDF)',
    contact: 'Contato',
  },
  chat: [
    { prefix: 'system', text: 'pedro entrou no chat' },
    {
      prefix: 'pedro',
      text: (
        <>
          oi! eu crio APIs REST com Java e Spring Boot, e também já trabalhei com Node.js, TypeScript e Python{' → '}
          <Link href="/pt/experience#skills" className={linkClass}>/skills</Link>
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          e se duas pessoas reservarem o mesmo horário ao mesmo tempo? no meu{' '}
          <Link href="/pt/projects#appointment-system" className={linkClass}>Appointment System</Link>,
          {' '}só uma consegue, e um teste prova isso
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          também fiz o <Link href="/pt/projects#finora" className={linkClass}>Finora</Link>,
          {' '}o app de finanças que uso todo dia
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          hoje sou estagiário na SEDUC RS, a Secretaria da Educação do estado. antes, trabalhei em um CMS de turismo na SouJunior Labs{' → '}
          <Link href="/pt/experience" className={linkClass}>/experiência</Link>
        </>
      ),
    },
    {
      prefix: 'pedro',
      text: (
        <>
          procuro uma vaga júnior de back-end. se o seu time está contratando, vou gostar de conversar{' → '}
          <Link href="/pt/contact" className={linkClass}>/contato</Link>
        </>
      ),
    },
    { prefix: 'pedro', text: '{\\__/}\n( •-•)\n/つ☕' },
  ],
  projects: {
    title: 'Projetos',
    intro: 'Dois projetos em Java e Spring Boot, e o principal problema que cada um precisou resolver.',
    items: [
      {
        id: 'appointment-system',
        name: 'Appointment System',
        summary: 'API de agendamentos para profissionais autônomos, com página pública de reservas.',
        image: {
          src: '/images/appointment-system.webp',
          alt: 'Página de reservas com data, horários livres e um formulário com nome e e-mail',
          width: 1100,
          height: 690,
        },
        story: [
          { label: 'Problema', text: 'Duas pessoas podem pedir horários sobrepostos no mesmo instante. Se a aplicação só conferir antes de salvar, as duas podem passar.' },
          { label: 'Decisão', text: 'O PostgreSQL garante a regra. Uma restrição de exclusão recusa intervalos sobrepostos do mesmo profissional, mesmo quando os pedidos chegam juntos.' },
          { label: 'Resultado', text: 'Um teste de integração envia dois pedidos sobrepostos ao mesmo tempo: um é agendado e o outro recebe 409. O projeto tem mais de 200 testes automatizados, executados no GitHub Actions.' },
          { label: 'Limites', text: 'Ainda não há demonstração pública. O projeto roda localmente com um comando do Docker Compose.' },
        ],
        output: {
          caption: 'Dois pedidos enviados juntos a uma cópia local da API (saída resumida)',
          text: 'POST /appointments  14:00-15:00\n  201 Created\nPOST /appointments  14:30-15:30\n  409 Conflict',
        },
        technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Testcontainers', 'Docker'],
        links: [
          { label: 'Código', url: code.appointments },
          { label: 'A restrição', url: code.appointmentsConstraint },
          { label: 'O teste de concorrência', url: code.appointmentsTest },
        ],
      },
      {
        id: 'finora',
        name: 'Finora',
        summary: 'App de finanças pessoais que uso todo dia, conectado a contas bancárias por Open Finance.',
        image: {
          src: '/images/finora.webp',
          alt: 'Painel do Finora com saldo, entradas, saídas, últimas movimentações e próximas contas',
          width: 1280,
          height: 900,
        },
        story: [
          { label: 'Problema', text: 'A sincronização com o banco roda várias vezes, e cada uma traz transações que já estão no app.' },
          { label: 'Decisão', text: 'O Finora guarda o identificador que o provedor dos dados bancários dá a cada transação. A sincronização pula os que já conhece, e uma restrição de unicidade no banco de dados reforça a regra.' },
          { label: 'Resultado', text: 'Sincronizar de novo não cria duplicatas, e mover dinheiro entre as minhas contas não conta como gasto. O back-end tem mais de 500 testes automatizados.' },
          { label: 'Limites', text: 'A versão hospedada guarda os meus dados bancários, por isso não é aberta a visitantes. Esta imagem usa dados inventados.' },
        ],
        technologies: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Testcontainers', 'Docker', 'React Native (Expo)'],
        links: [
          { label: 'Código', url: code.finora },
          { label: 'A restrição', url: code.finoraConstraint },
          { label: 'O teste da sincronização', url: code.finoraTest },
        ],
      },
    ],
  },
  experience: {
    title: 'Experiência',
    jobs: [
      {
        role: 'Estagiário de Desenvolvimento de Software',
        place: 'SEDUC RS, Secretaria da Educação',
        period: 'mai. 2026 – presente',
        points: [
          'Reviso código gerado com IA e corrijo validação, formato e expressões regulares no envio de campos',
          'Criei todo o modo claro de um sistema interno que usa IA para resumir contratos de centenas de páginas',
          'Corrigi bugs de interface nesse sistema e em outro, criado para reunir contratos no lugar de planilhas e da consulta a 4 sites',
          'Encontro problemas de segurança em revisões de código e testes, e uso Selenium e Playwright em automações',
        ],
      },
      {
        role: 'Desenvolvedor Back-end',
        place: 'SouJunior Labs, remoto',
        period: 'abr. 2025 – mai. 2026',
        points: [
          'Desenvolvi o back-end da primeira versão do TurisMendes, um CMS de turismo para a cidade de Mendes (RJ)',
          'Criei APIs REST de trilhas, museus e eventos, e a autenticação dos administradores, com Node.js, Express e TypeScript',
          'Modelei os dados com MySQL e Prisma e escrevi testes automatizados das regras de negócio',
        ],
      },
    ],
    skillsTitle: 'Skills: o que uso, e onde',
    skills: [
      { where: 'Meus projetos em Java', items: 'Java 21, Spring Boot, Spring Data JPA, Spring Security, PostgreSQL, JUnit 5, Testcontainers, Maven, Docker, GitHub Actions' },
      { where: 'Na SEDUC RS', items: 'JavaScript, Python, FastAPI, Node.js, PostgreSQL, Selenium, Playwright' },
      { where: 'Na SouJunior Labs', items: 'Node.js, Express, TypeScript, MySQL, Prisma, Docker' },
      { where: 'App do Finora e este site', items: 'TypeScript, React Native (Expo), React, Next.js, Tailwind CSS' },
    ],
    educationTitle: 'Formação',
    education: [
      { name: 'Bacharelado em Ciência da Computação', place: 'UniRitter', period: 'out. 2025 – dez. 2029 (previsão)' },
      { name: 'Desenvolvimento web full stack, 1.500 horas', place: 'Trybe', period: 'fev. 2023 – mai. 2024' },
      { name: 'Certificação em Python', place: 'Trybe', period: 'mai. 2024' },
    ],
    languages: 'Português (nativo), inglês (fluente) e mandarim (básico)',
  },
  contact: {
    title: 'Contato',
    intro: 'Quer conversar sobre uma vaga de back-end? Mande um e-mail ou uma mensagem no LinkedIn.',
    email: 'E-mail',
    resumesTitle: 'Currículo',
  },
};
