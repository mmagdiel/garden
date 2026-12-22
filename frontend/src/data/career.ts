/** Magdiel's career, from his resume. Every text exists in both languages: the types enforce it.
    Clients of his employers are described, not named. */
import type { Lang } from '@/i18n';
type Text = Record<Lang, string>;

export interface Job { company: string; role: Text; from: number; to: number; months: number; summary: Text; stack: string[] }

/** Newest first. */
export const jobs: Job[] = [
  {
    company: 'Tech Education Colombia', from: 2025, to: 2026, months: 7,
    role: { es: 'Responsable técnico de Colombia', en: 'Technical lead for Colombia' },
    summary: {
      es: 'Lideré un equipo de más de 20 desarrolladores. Configuré un servidor Asterisk que lleva las llamadas de WhatsApp a agentes de IA, creados con ADK, que atienden por voz y texto.',
      en: 'I led a team of more than 20 developers. I set up an Asterisk server that routes WhatsApp calls to AI agents, built with ADK, that answer by voice and text.',
    },
    stack: ['TypeScript', 'Angular', 'C#', '.NET', 'Asterisk', 'Google ADK', 'WhatsApp API', 'RabbitMQ'],
  },
  {
    company: 'Solvo', from: 2025, to: 2025, months: 6,
    role: { es: 'Desarrollador full stack', en: 'Full stack developer' },
    summary: {
      es: 'Desarrollé módulos completos en Django para software hotelero y endpoints para un sistema de punto de venta. Optimicé consultas y participé en la migración gráfica del configurador, todo con pruebas unitarias.',
      en: 'I built complete Django modules for hotel software and endpoints for a point of sale system. I optimized queries and took part in the visual migration of the configurator, all with unit tests.',
    },
    stack: ['Python', 'Django', 'Celery', 'Redis', 'Docker', 'Angular', 'Pytest', 'Claude Code'],
  },
  {
    company: 'Mercado Libre', from: 2022, to: 2025, months: 30,
    role: { es: 'Líder técnico de software', en: 'Software technical leader' },
    summary: {
      es: 'Co-desarrollé Polycard, una solución para web, Java, Jetpack Compose y SwiftUI que se usa en todo Mercado Libre: más de 2 millones de renders por segundo y más del 95 % de cobertura de pruebas. Coordiné el desarrollo mobile y apoyé su adopción.',
      en: 'I co-developed Polycard, a solution for web, Java, Jetpack Compose and SwiftUI used across Mercado Libre: more than 2 million renders per second and over 95% test coverage. I coordinated mobile development and supported its adoption.',
    },
    stack: ['TypeScript', 'React', 'Node', 'Java', 'Jetpack Compose', 'SwiftUI', 'Jest', 'Copilot', 'Cursor'],
  },
  {
    company: 'Habi', from: 2022, to: 2022, months: 9,
    role: { es: 'Desarrollador senior de software', en: 'Senior software developer' },
    summary: {
      es: 'Lideré el frontend de las aplicaciones que gestionan la compraventa de inmuebles, con cientos de validaciones. Migré un monolito de JavaScript a microfrontends en TypeScript y construí un control de acceso global compatible con serverless.',
      en: 'I led the frontend of the apps that manage home buying and selling, with hundreds of validations. I migrated a JavaScript monolith to TypeScript microfrontends and built a global access control that works with serverless.',
    },
    stack: ['TypeScript', 'React', 'Node', 'Python', 'Serverless', 'Pipefy', 'Jest'],
  },
  {
    company: 'Quick', from: 2020, to: 2022, months: 15,
    role: { es: 'Líder de frontend', en: 'Frontend team lead' },
    summary: {
      es: 'Lideré un equipo de frontend de 6 personas en logística. Impulsé una librería de componentes compartida por más de 5 aplicaciones y reduje el costo de los mapas de 15.000 a 450 USD al mes.',
      en: 'I led a frontend team of 6 in logistics. I drove a component library shared by more than 5 apps and cut the cost of maps from USD 15,000 to 450 a month.',
    },
    stack: ['TypeScript', 'React', 'Gatsby', 'SWR', 'Node', 'MapLibre', 'Python', 'Jest'],
  },
  {
    company: 'ST&T', from: 2019, to: 2020, months: 13,
    role: { es: 'Desarrollador de software', en: 'Software developer' },
    summary: {
      es: 'Para una central de información crediticia, desarrollé más de 30 componentes de React como islas dinámicas dentro de una aplicación Java renderizada en el servidor, reemplazando jQuery sin exponer APIs.',
      en: 'For a credit bureau, I built more than 30 React components as dynamic islands inside a server-rendered Java app, replacing jQuery without exposing APIs.',
    },
    stack: ['React', 'Redux', 'Java', 'Spring', 'Thymeleaf', 'jQuery', 'PostgreSQL'],
  },
  {
    company: 'Thools Consulting', from: 2018, to: 2018, months: 10,
    role: { es: 'Desarrollador web frontend', en: 'Frontend web developer' },
    summary: {
      es: 'Para una cementera, automaticé la planificación de fletes con un algoritmo voraz sobre valor presente: pasó de horas a minutos. Construí tableros en Power BI, con su ETL, para la alta dirección.',
      en: 'For a cement company, I automated freight planning with a greedy algorithm over present value: it went from hours to minutes. I built Power BI dashboards, with their ETL, for senior management.',
    },
    stack: ['jQuery', 'Math.js', 'SharePoint', 'Power Automate', 'Power BI', 'DAX', 'SQL Server'],
  },
  {
    company: 'Premiere Soluciones Integrales', from: 2016, to: 2017, months: 14,
    role: { es: 'Coordinador de inteligencia de negocios', en: 'Business intelligence manager' },
    summary: {
      es: 'En una importadora médica, construí los indicadores estratégicos para elegir a qué país expandirse. Desarrollé un CRM para ferias y reportes de asistencia con modelo en estrella.',
      en: 'At a medical importer, I built the strategic indicators used to choose which country to expand to. I developed a CRM for trade fairs and attendance reports with a star schema.',
    },
    stack: ['Python', 'Pandas', 'PHP', 'Yii2', 'Odoo', 'MySQL', 'SQLite'],
  },
  {
    company: 'SME', from: 2015, to: 2016, months: 10,
    role: { es: 'Desarrollador de software', en: 'Software developer' },
    summary: {
      es: 'Para uno de los mayores avicultores de Colombia, calibré con ingenieros agrónomos modelos de lógica difusa que ajustan la alimentación según el clima, la fase de crianza y la mortalidad: un ahorro estimado de 4 millones de USD por ciclo.',
      en: 'For one of the largest poultry producers in Colombia, I worked with agronomists to calibrate fuzzy logic models that adjust feeding to weather, growth stage and mortality: an estimated saving of USD 4 million per cycle.',
    },
    stack: ['Java', 'jFuzzyLogic', 'Spring', 'SAP HANA'],
  },
];

export const education: { school: string; degree: Text; year: number }[] = [
  { school: 'Universidad Santo Tomás', degree: { es: 'Maestría en Tecnologías Limpias', en: 'Master’s degree in Clean Technologies' }, year: 2025 },
  { school: 'Universidad de Carabobo', degree: { es: 'Licenciatura en Matemáticas', en: 'Bachelor of Mathematics' }, year: 2013 },
];

export const spoken: { name: Text; level: Text }[] = [
  { name: { es: 'Español', en: 'Spanish' }, level: { es: 'nativo', en: 'native' } },
  { name: { es: 'Inglés', en: 'English' }, level: { es: 'B2', en: 'B2' } },
];

export const skills = ['TypeScript', 'React', 'Angular', 'Node', 'Java', 'Python', 'Django', 'Claude Code', 'Copilot', 'Google ADK', 'Docker', 'SQL', 'Power BI', 'Pandas'];
