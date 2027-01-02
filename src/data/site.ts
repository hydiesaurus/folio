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

type Bug = [title: string, expected: string, actual: string];
export const cloths: { id: MotifId; name: string; bugs: Bug[] }[] = [
  {
    id: 'kawung',
    name: 'Kawung, the big cloth',
    bugs: [
      [
        'Petal turned the wrong way',
        'Four petals point to the four corners.',
        'One petal leans 22 degrees off.',
      ],
      ['Petal is missing', 'Every kawung has four petals.', 'One has three.'],
      [
        'Seed lies sideways',
        'Each seed runs along its petal.',
        'One seed lies across its petal.',
      ],
      [
        'Petal stopped growing',
        'All petals are the same length.',
        'One is about half as long.',
      ],
      ['Petal has no seed', 'Every petal holds one seed.', 'One petal is empty.'],
      [
        'Petal slid over the centre',
        'Petals meet in the middle without touching.',
        'One petal covers the centre.',
      ],
      [
        'Petal is too thin',
        'All petals are the same width.',
        'One is less than half as wide.',
      ],
      [
        'Seed is too big',
        'All seeds are the same size.',
        'One seed nearly fills its petal.',
      ],
    ],
  },
  {
    id: 'batik',
    name: 'Batik recognition',
    bugs: [
      [
        'Flower is missing a petal',
        'Every flower has eight petals.',
        'One flower has seven.',
      ],
      [
        'Flower lost its centre',
        'A dot sits in the middle of each flower.',
        'One flower has a hole there.',
      ],
      [
        'Petal leans on its neighbour',
        'Petals are spaced evenly.',
        'One petal touches the next.',
      ],
      [
        'Petal is too short',
        'All eight petals are the same length.',
        'One is half as long.',
      ],
      [
        'Centre grew too large',
        'The centre is a small dot.',
        'One centre covers the base of its petals.',
      ],
    ],
  },
  {
    id: 'gold',
    name: 'Berkah Arifin',
    bugs: [
      [
        'Gem slipped out of its setting',
        'The gem sits in the middle of the rings.',
        'One gem sits up and to the right.',
      ],
      ['Gem is missing', 'Every setting holds a gem.', 'One setting is empty.'],
      [
        'Ring is the wrong size',
        'All rings are the same size.',
        'One ring is much smaller.',
      ],
      [
        'Gem set at an angle',
        'Every gem stands on its point.',
        'One gem lies on its side.',
      ],
      [
        'Gem too big for its setting',
        'All gems are the same size.',
        'One is almost twice as big.',
      ],
    ],
  },
  {
    id: 'gym',
    name: 'WinnerGym',
    bugs: [
      [
        'Barbell loaded unevenly',
        'Two plates on each side.',
        'One barbell has a single plate on the right.',
      ],
      [
        'Barbell is not level',
        'Every barbell is horizontal.',
        'One tips up on the right.',
      ],
      [
        'Wrong plate on the bar',
        'Both outer plates are the same height.',
        'The left one is less than half as tall.',
      ],
      [
        'Plate slid along the bar',
        'Plates sit at the ends of the bar.',
        'One plate is in the middle.',
      ],
      [
        'Barbell has no bar',
        'A bar joins the plates.',
        'One set of plates floats on its own.',
      ],
    ],
  },
  {
    id: 'maja',
    name: 'Majadigi SuperApp',
    bugs: [
      [
        'Connection misses its node',
        'Lines join every pair of nodes.',
        'One line swings away from its node.',
      ],
      ['Node has no core', 'Each hub has a dark dot inside.', 'One hub is blank.'],
      [
        'Hub drifted off centre',
        'Lines cross in the middle of the hub.',
        'One hub sits too far right.',
      ],
      ['Hub shrank', 'All hubs are the same size.', 'One is half as wide.'],
      ['Connection is missing', 'Four lines leave every hub.', 'One hub has three.'],
    ],
  },
  {
    id: 'iccn',
    name: 'ICCN',
    bugs: [
      [
        'Window missing from a tower',
        'Six windows on the tall tower.',
        'One tower has five.',
      ],
      ['House has no door', 'Every house has a door.', 'One has no way in.'],
      [
        'Roof block slid sideways',
        'The block sits in the middle of the roof.',
        'One hangs over the edge.',
      ],
      [
        'Round window is too big',
        'All round windows are the same size.',
        'One nearly fills the wall.',
      ],
      [
        'Two windows ran together',
        'Windows come in separate pairs.',
        'One pair is a single wide window.',
      ],
    ],
  },
  {
    id: 'data',
    name: 'Satu Data',
    bugs: [
      [
        'Outlier in the dots',
        'The corner dots are the smallest.',
        'One corner dot is three times too big.',
      ],
      [
        'Data point is missing',
        'Four large dots in every group.',
        'One group has three.',
      ],
      [
        'Dot is out of line',
        'Dots sit on an even grid.',
        'One dot has moved to the right.',
      ],
      [
        'Large dot shrank',
        'The four middle dots are the largest.',
        'One of them is tiny.',
      ],
      [
        'Edge dot grew',
        'Edge dots are smaller than the middle ones.',
        'One edge dot is just as big.',
      ],
    ],
  },
];
export const hides = (cloth: string) => (cloth === 'kawung' ? 5 : 3);
export const total = cloths.reduce((n, c) => n + hides(c.id), 0);
export const pool = cloths.flatMap((c) =>
  c.bugs.map(([title, expected, actual], i) => ({
    id: `${c.id}-${i + 1}`,
    n: i,
    cloth: c.id,
    title,
    expected,
    actual,
  })),
);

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
