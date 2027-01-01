import type { MotifId } from '../lib/motifs';

export const me = {
  name: 'hydie',
  role: 'QA engineer',
  email: 'hydie.code@gmail.com',
  description:
    'hydie is a QA engineer in Indonesia, working in manual, API and automated testing for web, e-commerce and government platforms.',
  links: [
    ['LinkedIn', 'https://linkedin.com/in/hydie'],
    ['GitHub', 'https://github.com/hydiesaurus'],
    [
      'QA work samples',
      'https://drive.google.com/drive/folders/1PZsa6E2oCd6mHGlZvvlqgL3p5WPDYQOQ',
    ],
  ],
} as const;

export interface Project {
  motif: MotifId;
  name: string;
  role: string;
  text: string;
  links: [label: string, url: string][];
  note?: string;
}
export const projects: Project[] = [
  {
    motif: 'batik',
    name: 'Batik recognition model and app',
    role: 'Thesis',
    text: 'A convolutional neural network that classifies 25 Indonesian batik motifs, built into a web app that recognises them in real time.',
    links: [
      ['Code on GitHub', 'https://github.com/hydiesaurus/batikify'],
      ['Dataset on Kaggle', 'https://www.kaggle.com/datasets/hydiexe/dataset-fix'],
    ],
  },
  {
    motif: 'gold',
    name: 'Berkah Arifin Jewelry Marketplace',
    role: 'Lead, QA',
    text: 'An online shop for gold and jewelry, with a product catalog, secure transactions and inventory management.',
    links: [],
    note: 'No longer online',
  },
  {
    motif: 'gym',
    name: 'WinnerGym Membership System',
    role: 'Lead, QA, UI/UX',
    text: 'Gym memberships, subscriptions, attendance and performance monitoring, run from one admin dashboard.',
    links: [['winnergymblitar.com', 'https://winnergymblitar.com']],
  },
  {
    motif: 'maja',
    name: 'Majadigi SuperApp',
    role: 'QA',
    text: 'East Java’s digital public service platform, bringing government services together.',
    links: [['majadigi.jatimprov.go.id', 'https://majadigi.jatimprov.go.id/']],
  },
  {
    motif: 'iccn',
    name: 'ICCN',
    role: 'QA',
    text: 'The official platform of the Indonesia Creative Cities Network, promoting creative cities and collaboration between them.',
    links: [['iccn.or.id', 'https://iccn.or.id/']],
  },
  {
    motif: 'data',
    name: 'Satu Data',
    role: 'QA',
    text: 'Public government datasets from East Java that citizens, researchers and organizations can download and use.',
    links: [['opendata.jatimprov.go.id', 'https://opendata.jatimprov.go.id/']],
  },
];

export const jobs = [
  {
    role: 'Software Quality Assurance',
    at: 'Profile Image Studio',
    when: 'Oct 2025 – Apr 2026',
    start: 33,
    months: 7,
    text: 'Planned and ran end-to-end manual and automated tests to validate performance and scalability. Reported bugs with recommendations, and checked every release against business requirements.',
  },
  {
    role: 'Product Manager',
    at: 'Rakamin Academy',
    when: 'Oct 2025 – Nov 2025',
    start: 33,
    months: 2,
    text: 'Researched user needs and pain points, then wrote the product requirement document for the proposed solution, with weekly tasks and coaching.',
  },
  {
    role: 'IT Project-Product Manager',
    at: 'Havedev',
    when: 'Sept 2024 – Sept 2025',
    start: 20,
    months: 13,
    text: 'Ran planning, tracking and delivery with Scrum and Jira. Kept product, engineering and QA aligned, and delivery within scope and budget.',
  },
  {
    role: 'QA Engineer',
    at: 'Havedev',
    when: 'Jun 2024 – Sept 2025',
    start: 17,
    months: 16,
    text: 'Did manual and exploratory testing and supported test automation. Tracked defects and test cases with Jira and CI/CD tools, and documented procedures and bug reports.',
  },
  {
    role: 'Teaching Assistant',
    at: 'Kampus Mengajar 5, MBKM',
    when: 'Feb 2023 – Jun 2023',
    start: 1,
    months: 5,
    text: 'Taught basic programming and computational thinking, improved the school website, and helped teachers with digital tools.',
  },
];
export const span = 42;
