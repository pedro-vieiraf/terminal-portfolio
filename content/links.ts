export const site = 'https://terminal-portfolio-chi-red.vercel.app';
export const email = 'pedrovieirafdev@gmail.com';
export const github = 'https://github.com/pedro-vieiraf';
export const linkedin = 'https://linkedin.com/in/pedro-vieira-dev/';

export const resumes = {
  en: { file: '/pedro-vieira-resume.pdf', label: 'English (PDF)' },
  pt: { file: '/pedro-vieira-curriculo.pdf', label: 'Português (PDF)' },
};

export const linkClass = 'underline underline-offset-4';

// Links to code point to fixed commits, so the line numbers stay right.
const appointments = `${github}/appointment-system`;
const appointmentsAt = `${appointments}/blob/6bf7921b04b76f0092aaf78c6ae30f03d1376cf6`;
const finora = `${github}/finora`;
const finoraAt = `${finora}/blob/0e9ca21271ac937bd417d343e0173c18dfa7bae1`;

export const code = {
  appointments,
  appointmentsConstraint: `${appointmentsAt}/src/main/resources/appointment-slot-constraints.sql#L10-L22`,
  appointmentsTest: `${appointmentsAt}/src/test/java/com/pedrovieira/appointmentsystem/AppointmentFlowIntegrationTest.java#L692`,
  finora,
  finoraConstraint: `${finoraAt}/backend/src/main/resources/schema.sql#L144-L149`,
  finoraTest: `${finoraAt}/backend/src/test/java/com/pedro/ledger/infrastructure/openfinance/OpenFinanceSyncPlanTest.java#L62`,
};
