// Professional history for /experience/, newest first.
// Roles, titles, and dates match the Academic CV source (cv/cv_long_2026.tex, kept out of git).

export interface Role {
  org: string;
  orgUrl?: string;
  title: string;
  dates: string;
  location?: string;
  summary: string;
  /** Short list of highlights; used for the current role only. Keep in sync with cv/resume_2026.tex. */
  areas?: string[];
}

export const currentRole: Role = {
  org: 'CodaMetrix',
  orgUrl: 'https://www.codametrix.com/',
  title: 'Applied Scientist III',
  dates: 'June 2025 – Present',
  location: 'Boston, MA',
  summary:
    'I build LLM systems for automated medical coding, from research and evaluation through production delivery.',
  areas: [
    'An evidence-grounded LLM system for automated medical coding, developed from research through production deployment',
    'Confidence estimation with a lightweight, self-hosted LLM that decides when a prediction can be automated, at a fraction of the previous inference cost',
    'A multi-stage LLM pipeline for shared/split visit coding',
    'A tool-using LLM-as-judge agent that audits diagnosis codes through evidence-grounded reasoning, deterministic verification, and iterative feedback',
    'Evaluation methods for these systems: annotated gold sets, expert coder audits, significance testing, and cost analysis',
  ],
};

export const internships: Role[] = [
  {
    org: 'Amazon',
    title: 'Applied Scientist Intern',
    dates: 'June 2024 – September 2024',
    location: 'Boston, MA',
    summary:
      'Applied research on LLM-based information retrieval. Fine-tuned LLMs to perform passage extraction and relevance reranking jointly, and evaluated retrieval and ranking quality for downstream question answering.',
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
    title: 'NLP Intern',
    dates: 'August 2020 – August 2021',
    location: 'New York, NY',
    summary:
      'Developed NLP and information extraction approaches for processing unstructured insurance documents.',
  },
  {
    org: 'Seagull Cognition',
    title: 'NLP Intern',
    dates: 'January 2019 – July 2019',
    location: 'Concord, MA',
    summary:
      'Worked on linguistically motivated document understanding and information extraction for insurance contracts.',
  },
];
