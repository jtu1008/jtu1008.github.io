// Central site configuration — edit author info, nav, and metadata here.

export interface NavLink {
  title: string;
  url: string;
}

export type SocialIcon = 'email' | 'scholar' | 'linkedin' | 'github' | 'twitter';

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIcon;
}

export const site = {
  title: 'Jingxuan Tu',
  titleSeparator: '-',
  description:
    'Jingxuan Tu is an Applied Scientist at CodaMetrix and a Ph.D. in Computational Linguistics, working on large language models, agentic AI, language reasoning, and applied machine learning.',
  url: 'https://jingxuantu.com',
  locale: 'en-US',
};

export const author = {
  name: 'Jingxuan Tu',
  nameZh: '屠竞轩',
  avatar: '/assets/images/avator.jpeg',
  /** Sidebar lines, shown one per line under the name. */
  bio: ['Applied Scientist III @\u00a0CodaMetrix', 'LLMs · Agentic AI · NLP'],
  location: 'Boston, MA',
  email: 'tujingxuan1994@gmail.com',
};

// Top masthead navigation (mirrors the old _data/navigation.yml).
export const nav: NavLink[] = [
  { title: 'Home', url: '/' },
  { title: 'Experience', url: '/experience/' },
  { title: 'Research', url: '/research/' },
  { title: 'Publications', url: '/pub/' },
  { title: 'Service', url: '/service/' },
  { title: 'Reading', url: '/reading/' },
  // { title: 'Blog', url: '/blog/' }, // re-enable when the blog is ready to launch
];

// Sidebar profile links. Email is always shown; add more as desired.
export const social: SocialLink[] = [
  { label: 'Email', url: 'mailto:tujingxuan1994@gmail.com', icon: 'email' },
  {
    label: 'Google Scholar',
    url: 'https://scholar.google.com/citations?user=eFA-RpAAAAAJ',
    icon: 'scholar',
  },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jingxuantu/', icon: 'linkedin' },
  // Add when ready:
  // { label: 'GitHub', url: 'https://github.com/<handle>', icon: 'github' },
  // { label: 'X', url: 'https://x.com/<handle>', icon: 'twitter' },
];

export interface DocumentLink {
  label: string;
  /** Path under /public, e.g. '/assets/foo.pdf'. */
  href: string;
}

// Downloadable documents shown on the homepage. A link only renders if its file
// exists in /public at build time, so a planned document can be listed here
// before the PDF is added (drop the file in and it appears; no broken links).
export const documents: DocumentLink[] = [
  { label: 'Resume', href: '/assets/Resume-jingxuantu.pdf' },
  { label: 'Academic CV', href: '/assets/CV-long-2025-jingxuantu.pdf' },
];
