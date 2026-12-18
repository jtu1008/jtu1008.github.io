// Professional history for /experience/, newest first.
// Internship dates and titles match the Academic CV (public/assets/CV-long-2025-jingxuantu.pdf),
// except the 2023 CodaMetrix title (the CV says Linguistics Intern). The current role postdates that CV.

export interface Role {
  org: string;
  orgUrl?: string;
  title: string;
  dates: string;
  location?: string;
  summary: string;
  /** Short list of focus areas; used for the current role only. */
  areas?: string[];
}

export const currentRole: Role = {
  org: 'CodaMetrix',
  orgUrl: 'https://www.codametrix.com/',
  title: 'Applied Scientist III',
  dates: 'June 2025 – Present',
  location: 'Boston, MA',
  summary:
    'I develop LLM-powered and agentic AI systems for automated medical coding, working across research, system design, evaluation, and production delivery.',
  areas: [
    'Agentic LLM workflows and multi-step reasoning systems',
    'Evidence-grounded predictions and explainable AI outputs',
    'LLM evaluation, reliability, and quality assurance',
    'Data development and annotation strategies',
    'End-to-end development of production AI systems',
    'Cross-functional collaboration with engineering, product, and domain experts',
  ],
};

export const internships: Role[] = [
  {
    org: 'Amazon',
    title: 'Applied Scientist Intern',
    dates: 'June 2024 – September 2024',
    location: 'Boston, MA',
    summary:
      'Conducted applied research on LLM-based information retrieval, focusing on dynamic passage extraction and reranking. Fine-tuned language models to jointly address passage extraction and retrieval quality.',
  },
  {
    org: 'CodaMetrix',
    title: 'Applied Scientist Intern',
    dates: 'June 2023 – September 2023',
    location: 'Boston, MA',
    summary:
      'Applied transformer-based models and large language models to medical code prediction and evidence extraction from clinical documentation.',
  },
  {
    org: 'Hiscox',
    title: 'Linguistics Intern',
    dates: 'August 2020 – August 2021',
    location: 'New York, NY',
    summary:
      'Developed NLP and information extraction approaches for processing unstructured insurance documents.',
  },
  {
    org: 'Seagull Cognition',
    title: 'Linguistics Intern',
    dates: 'January 2019 – July 2019',
    location: 'Concord, MA',
    summary:
      'Worked on linguistically motivated document understanding and information extraction for insurance contracts.',
  },
];
